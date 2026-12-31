<?php

namespace App\Http\Controllers;

use App\Models\ScanJob;
use App\Models\ScanProfile;
use App\Models\Target;
use App\Models\Vulnerability;
use App\Services\NotificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Inertia\Response;

class ScanJobController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()?->isChecker() ?? false, 403);

        $targets = Target::query()
            ->orderBy('name')
            ->get()
            ->map(static fn (Target $target): array => [
                'id' => $target->id,
                'name' => $target->name,
                'targetUrl' => $target->target_url,
                'targetType' => $target->target_type,
                'environment' => $target->environment,
                'isVerified' => $target->is_verified,
            ])
            ->values()
            ->all();

        $scanProfiles = ScanProfile::query()
            ->orderBy('id')
            ->get()
            ->map(static fn (ScanProfile $profile): array => [
                'id' => $profile->id,
                'name' => $profile->name,
                'spiderEnabled' => $profile->spider_enabled,
                'ajaxSpiderEnabled' => $profile->ajax_spider_enabled,
                'activeScanEnabled' => $profile->active_scan_enabled,
                'maxDurationMinutes' => $profile->max_duration_minutes,
            ])
            ->values()
            ->all();

        $activeJob = ScanJob::query()
            ->with(['target', 'scanProfile', 'vulnerabilities'])
            ->whereIn('status', ['running', 'queued', 'paused'])
            ->latest('id')
            ->first();

        if ($activeJob !== null) {
            $this->syncProgress($activeJob);

            if (! in_array($activeJob->status, ['running', 'queued', 'paused'], true)) {
                $activeJob = null;
            }
        }

        $activeScan = null;
        if ($activeJob !== null) {
            $startedAt = $activeJob->started_at ?? $activeJob->created_at;
            $elapsed = $startedAt !== null ? $startedAt->diffForHumans(null, true) : '0m';

            $findings = $activeJob->vulnerabilities
                ->take(3)
                ->map(static fn (Vulnerability $vuln): array => [
                    'id' => $vuln->id,
                    'title' => $vuln->title,
                    'severity' => $vuln->severity,
                    'url' => $vuln->url,
                    'status' => $vuln->status,
                ])
                ->values()
                ->all();

            $counts = $activeJob->severityCounts();

            $activeScan = [
                'id' => $activeJob->id,
                'zapScanId' => $activeJob->zap_scan_id ?? (string) $activeJob->id,
                'status' => $activeJob->status,
                'progress' => $activeJob->progress,
                'elapsedText' => $elapsed,
                'targetId' => $activeJob->target_id,
                'targetName' => $activeJob->target->name,
                'targetUrl' => $activeJob->target->target_url,
                'profileName' => $activeJob->scanProfile->name,
                'summaryCritical' => $counts['critical'],
                'summaryHigh' => $counts['high'],
                'summaryMedium' => $counts['medium'],
                'summaryLow' => $counts['low'],
                'findings' => $findings,
            ];
        }

        $recentScans = ScanJob::query()
            ->with(['target', 'scanProfile', 'vulnerabilities'])
            ->where('status', 'completed')
            ->latest('finished_at')
            ->latest('id')
            ->take(10)
            ->get()
            ->map(static fn (ScanJob $job): array => [
                'id' => $job->id,
                'zapScanId' => $job->zap_scan_id ?? (string) $job->id,
                'status' => $job->status,
                'progress' => $job->progress,
                'targetId' => $job->target_id,
                'targetName' => $job->target->name,
                'targetUrl' => $job->target->target_url,
                'profileName' => $job->scanProfile->name,
                'finishedAtHuman' => ($job->finished_at ?? $job->updated_at)?->diffForHumans() ?? 'Recently',
                'summaryCritical' => $job->severityCounts()['critical'],
                'summaryHigh' => $job->severityCounts()['high'],
                'summaryMedium' => $job->severityCounts()['medium'],
                'summaryLow' => $job->severityCounts()['low'],
            ])
            ->values()
            ->all();

        return Inertia::render('Admin/ScanPage', [
            'targets' => $targets,
            'scanProfiles' => $scanProfiles,
            'activeScan' => $activeScan,
            'recentScans' => $recentScans,
        ]);
    }

    /**
     * Base URL ZAP dari config (bukan hardcode) supaya aman untuk
     * multi-instance deployment dengan IP server berbeda.
     */
    private function zapBaseUrl(): string
    {
        return rtrim((string) config('services.zap.url'), '/');
    }

    /**
     * Ambil progress satu stage ZAP (0-100) lewat endpoint view/status.
     * Null berarti status tidak bisa dibaca dan polling dilewati.
     */
    private function zapStatus(string $path, array $params): ?int
    {
        $response = Http::timeout(5)->get($this->zapBaseUrl().$path, $params + [
            'apikey' => config('services.zap.key'),
        ]);

        if (! $response->successful()) {
            return null;
        }

        $status = filter_var($response->json('status'), FILTER_VALIDATE_INT);

        return $status === false ? null : max(0, min(100, $status));
    }

    /**
     * Batas durasi dihitung Laravel dari started_at, bukan dari ZAP.
     */
    private function exceedsMaxDuration(ScanJob $scanJob): bool
    {
        $limit = $scanJob->scanProfile?->max_duration_minutes;

        return $limit !== null
            && $scanJob->started_at !== null
            && $scanJob->started_at->copy()->addMinutes($limit)->isPast();
    }

    /**
     * Kirim aksi pause/resume/stop ke setiap stage ZAP yang aktif.
     *
     * @param  array<string, string>  $actions  stage => action
     */
    private function applyZapAction(ScanJob $scanJob, array $actions): void
    {
        if ($actions === [] || ! config('services.zap.url')) {
            return;
        }

        $spiderScanId = $scanJob->spider_scan_id
            ?? ($scanJob->ascan_scan_id === null && ! $scanJob->ajax_spider_enabled ? $scanJob->zap_scan_id : null);

        $scanIds = [
            'spider' => $spiderScanId,
            'ascan' => $scanJob->ascan_scan_id,
            'ajaxSpider' => null,
        ];

        foreach ($actions as $stage => $zapAction) {
            // Ajax spider hanya punya aksi stop, tanpa scan id.
            if ($stage === 'ajaxSpider' && ! $scanJob->ajax_spider_enabled) {
                continue;
            }

            if ($stage !== 'ajaxSpider' && $scanIds[$stage] === null) {
                continue;
            }

            try {
                Http::timeout(3)->get($this->zapBaseUrl()."/JSON/{$stage}/action/{$zapAction}/", array_filter([
                    'apikey' => config('services.zap.key'),
                    'scanId' => $scanIds[$stage],
                ]));
            } catch (\Throwable $e) {
                Log::warning('ZAP scan status action failed', [
                    'scan_job_id' => $scanJob->id,
                    'stage' => $stage,
                    'action' => $zapAction,
                    'error' => $e->getMessage(),
                ]);
            }
        }
    }

    /**
     * Poll setiap stage yang aktif (spider, ajax spider, active scan) lalu
     * simpan stage dengan progress paling kecil sebagai progress job.
     */
    private function syncProgress(ScanJob $scanJob): void
    {
        // Only poll ZAP for scans that are actually running. Queued/paused jobs
        // have no live ZAP session, so polling them would waste timeout budget.
        if ($scanJob->status !== 'running') {
            return;
        }

        // Laravel yang menghitung durasi; lewat batas profil berarti hentikan ZAP.
        if ($this->exceedsMaxDuration($scanJob)) {
            $this->applyZapAction($scanJob, [
                'spider' => 'stop',
                'ascan' => 'stop',
                'ajaxSpider' => 'stop',
            ]);

            $scanJob->status = 'stopped';
            $scanJob->finished_at = now();
            $scanJob->save();

            return;
        }

        // Job lama hanya menyimpan zap_scan_id untuk spider.
        $spiderScanId = $scanJob->spider_scan_id
            ?? ($scanJob->ascan_scan_id === null && ! $scanJob->ajax_spider_enabled ? $scanJob->zap_scan_id : null);

        if ($spiderScanId === null && $scanJob->ascan_scan_id === null && ! $scanJob->ajax_spider_enabled) {
            return;
        }

        try {
            $progresses = [];

            if ($spiderScanId !== null) {
                $progress = $this->zapStatus('/JSON/spider/view/status/', ['scanId' => $spiderScanId]);

                if ($progress === null) {
                    return;
                }

                $progresses[] = $progress;
            }

            if ($scanJob->ascan_scan_id !== null) {
                $progress = $this->zapStatus('/JSON/ascan/view/status/', ['scanId' => $scanJob->ascan_scan_id]);

                if ($progress === null) {
                    return;
                }

                $progresses[] = $progress;
            }

            if ($scanJob->ajax_spider_enabled) {
                $response = Http::timeout(5)->get($this->zapBaseUrl().'/JSON/ajaxSpider/view/status/', [
                    'apikey' => config('services.zap.key'),
                ]);

                if (! $response->successful()) {
                    return;
                }

                // Ajax spider tidak melaporkan persentase, hanya running/stopped.
                $progresses[] = $response->json('status') === 'running' ? 50 : 100;
            }

            if ($progresses === []) {
                return;
            }

            $progress = min($progresses);
            $wasCompleted = $scanJob->status === 'completed';

            $scanJob->progress = $progress;
            $scanJob->status = $progress >= 100 ? 'completed' : 'running';

            if ($progress >= 100 && $scanJob->finished_at === null) {
                $scanJob->finished_at = now();
            }

            $scanJob->save();

            // Spider selesai: tarik alert dari ZAP dan simpan sebagai vulnerability.
            if ($progress >= 100) {
                $this->syncVulnerabilities($scanJob);

                if (! $wasCompleted) {
                    $scanJob->load(['target', 'vulnerabilities']);
                    $counts = $scanJob->severityCounts();
                    $findings = array_sum($counts);

                    NotificationService::toAll(
                        'scan.completed',
                        'Scan completed',
                        'Scan of '.$scanJob->target->name.' finished with '.$findings.' finding(s): '
                            .$counts['critical'].' critical, '.$counts['high'].' high, '.$counts['medium'].' medium, '.$counts['low'].' low.',
                        '/vulnerability/scan',
                        [
                            'scan_job_id' => $scanJob->id,
                            'target_id' => $scanJob->target_id,
                        ],
                    );
                }
            }
        } catch (\Throwable $e) {
            // ZAP sedang tidak bisa dihubungi: pakai progress terakhir, coba lagi saat refresh.
            Log::warning('ZAP progress sync failed', [
                'scan_job_id' => $scanJob->id,
                'error' => $e->getMessage(),
            ]);
        }
    }

    /**
     * Simpan alert ZAP ke tabel vulnerabilities, di-dedupe lewat fingerprint.
     */
    private function syncVulnerabilities(ScanJob $scanJob): void
    {
        try {
            $response = Http::timeout(10)->get($this->zapBaseUrl().'/JSON/core/view/alerts/', [
                'apikey' => config('services.zap.key'),
                'baseurl' => $scanJob->target->scanUrl(),
                // 'start' => 0,
                // 'count' => 500,
            ]);
        } catch (\Throwable $e) {
            Log::warning('ZAP alerts request failed', [
                'scan_job_id' => $scanJob->id,
                'error' => $e->getMessage(),
            ]);

            return;
        }

        if (! $response->successful()) {
            Log::warning('ZAP alerts request returned an error', [
                'scan_job_id' => $scanJob->id,
                'status' => $response->status(),
            ]);

            return;
        }

        $alerts = (array) $response->json('alerts', []);

        DB::transaction(function () use ($scanJob, $alerts): void {
            foreach ($alerts as $alert) {
                if (! is_array($alert)) {
                    continue;
                }

                try {
                    $this->storeVulnerability($scanJob, $alert);
                } catch (\Throwable $e) {
                    // Satu alert bermasalah tidak boleh membatalkan alert lainnya.
                    Log::warning('ZAP alert could not be stored', [
                        'scan_job_id' => $scanJob->id,
                        'plugin_id' => $alert['pluginId'] ?? null,
                        'error' => $e->getMessage(),
                    ]);
                }
            }
        });
    }

    /**
     * @param  array<string, mixed>  $alert
     */
    private function storeVulnerability(ScanJob $scanJob, array $alert): void
    {
        $url = (string) ($alert['url'] ?? $scanJob->target->scanUrl());
        $parameter = trim((string) ($alert['param'] ?? '')) ?: null;
        $cweId = (int) ($alert['cweid'] ?? 0);
        $fingerprint = hash('sha256', implode('|', [
            $scanJob->target_id,
            (int) ($alert['pluginId'] ?? 0),
            $url,
            $parameter,
        ]));

        // alertRef di config/zap.php menang atas risk bawaan ZAP.
        $overrides = (array) config('zap.alert_ref_severity', []);
        $alertRef = trim((string) ($alert['alertRef'] ?? ''));
        $override = $alertRef !== '' ? ($overrides[$alertRef] ?? null) : null;

        $severity = match (strtolower((string) ($alert['risk'] ?? ''))) {
            'critical' => 'critical',
            'high' => 'high',
            'medium' => 'medium',
            default => 'low',
        };

        $vulnerability = Vulnerability::query()->firstOrNew(['fingerprint' => $fingerprint]);
        $vulnerability->fill([
            'title' => (string) ($alert['alert'] ?? $alert['name'] ?? 'ZAP finding'),
            'owasp_category' => $this->owaspCategory($alert),
            // ZAP memakai -1 untuk alert tanpa CWE; kolom cwe_id unsigned.
            'cwe_id' => $cweId > 0 ? $cweId : null,
            'severity' => in_array($override, ['medium', 'high', 'critical'], true) ? $override : $severity,
            'url' => $url,
            'parameter' => $parameter,
            'attack_payload' => trim((string) ($alert['attack'] ?? '')) ?: null,
            'evidence_request' => trim((string) ($alert['method'] ?? '').' '.$url) ?: null,
            'evidence_response' => trim((string) ($alert['evidence'] ?? '')) ?: null,
            'remediation_recommendation' => trim((string) ($alert['solution'] ?? '')) ?: null,
        ]);
        $vulnerability->scanJob()->associate($scanJob);
        $vulnerability->target()->associate($scanJob->target);
        $vulnerability->save();
    }

    /**
     * Kategori OWASP dari tag alert ZAP, contoh OWASP_2021_A05 -> A05:2021.
     *
     * @param  array<string, mixed>  $alert
     */
    private function owaspCategory(array $alert): ?string
    {
        foreach (array_keys((array) ($alert['tags'] ?? [])) as $tag) {
            if (preg_match('/^OWASP_(\d{4})_A(\d{2})/', (string) $tag, $matches) === 1) {
                return 'A'.$matches[2].':'.$matches[1];
            }
        }

        return null;
    }

    public function store(Request $request): RedirectResponse
    {
        abort_unless($request->user()?->isChecker() ?? false, 403);

        $validated = $request->validate([
            'target_id' => ['required', 'exists:targets,id'],
            'scan_profile_id' => ['required', 'exists:scan_profiles,id'],
            'zap_scan_id' => ['nullable', 'string', 'max:255'],
            'spider_scan_id' => ['nullable', 'string', 'max:255'],
            'ascan_scan_id' => ['nullable', 'string', 'max:255'],
            'ajax_spider_enabled' => ['sometimes', 'boolean'],
        ]);

        $target = Target::query()->findOrFail($validated['target_id']);
        abort_unless($target->is_verified, 403);

        $profile = ScanProfile::query()->findOrFail($validated['scan_profile_id']);

        $spiderScanId = trim((string) ($validated['spider_scan_id'] ?? ''));
        $ascanScanId = trim((string) ($validated['ascan_scan_id'] ?? ''));
        $ajaxEnabled = (bool) ($validated['ajax_spider_enabled'] ?? false);

        // Permintaan lama hanya mengirim zap_scan_id (spider).
        if ($spiderScanId === '' && $ascanScanId === '' && ! $ajaxEnabled) {
            $spiderScanId = trim((string) ($validated['zap_scan_id'] ?? ''));
        }

        $hasLiveStage = $spiderScanId !== '' || $ascanScanId !== '' || $ajaxEnabled;
        $zapScanId = match (true) {
            $spiderScanId !== '' => $spiderScanId,
            $ascanScanId !== '' => $ascanScanId,
            default => (string) random_int(1004, 9999),
        };

        $scanJob = new ScanJob([
            'zap_scan_id' => $zapScanId,
            'spider_scan_id' => $spiderScanId !== '' ? $spiderScanId : null,
            'ascan_scan_id' => $ascanScanId !== '' ? $ascanScanId : null,
            'ajax_spider_enabled' => $ajaxEnabled,
            'status' => $hasLiveStage ? 'running' : 'queued',
            'progress' => 0,
            'started_at' => now(),
        ]);
        $scanJob->target()->associate($target);
        $scanJob->scanProfile()->associate($profile);
        $scanJob->save();

        NotificationService::toAll(
            'scan.started',
            'Scan started',
            'A '.$profile->name.' scan was started for '.$target->name.'.',
            '/vulnerability/scan',
            ['scan_job_id' => $scanJob->id, 'target_id' => $target->id],
            $request->user()?->id,
        );

        if ($hasLiveStage) {
            $this->syncProgress($scanJob);
        }

        return back()->with('success', 'Scan job created for '.$target->name.'.');
    }

    public function updateStatus(Request $request, ScanJob $scanJob): RedirectResponse
    {
        abort_unless($request->user()?->isChecker() ?? false, 403);

        $validated = $request->validate([
            'status' => ['required', 'in:queued,running,paused,stopped,completed'],
        ]);

        $nextStatus = $validated['status'];
        $scanJob->status = $nextStatus;
        if ($nextStatus === 'stopped' || $nextStatus === 'completed') {
            $scanJob->finished_at = now();
        }
        $scanJob->save();

        $zapActions = match ($nextStatus) {
            'paused' => ['spider' => 'pause', 'ascan' => 'pause'],
            'running' => ['spider' => 'resume', 'ascan' => 'resume'],
            'stopped' => ['spider' => 'stop', 'ascan' => 'stop', 'ajaxSpider' => 'stop'],
            default => [],
        };

        $this->applyZapAction($scanJob, $zapActions);

        return back();
    }
}
