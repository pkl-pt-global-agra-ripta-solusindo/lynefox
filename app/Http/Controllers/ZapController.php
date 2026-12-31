<?php

namespace App\Http\Controllers;

use App\Models\Target;
use App\Services\NotificationService;
use Illuminate\Http\Client\Response;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Throwable;

class ZapController extends Controller
{
    /**
     * Helper terpusat untuk memanggil OWASP ZAP API menggunakan config().
     */
    private function callZap(string $path, array $params = [], ?int $timeout = null): Response
    {
        $zapUrl = rtrim((string) config('services.zap.url'), '/');
        $apiKey = config('services.zap.key');
        $timeout = $timeout ?? (int) config('services.zap.timeout', 30);

        if (! empty($apiKey)) {
            $params['apikey'] = $apiKey;
        }

        return Http::timeout($timeout)->get("{$zapUrl}{$path}", $params);
    }

    public function checkVersion(): JsonResponse
    {
        try {
            $response = $this->callZap('/JSON/core/view/version/', [], 5);

            if ($response->successful()) {
                return response()->json([
                    'success' => true,
                    'data' => $response->json(),
                ]);
            }

            return response()->json([
                'success' => false,
                'message' => 'Failed to connect to ZAP',
            ], 502);
        } catch (Throwable $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    public function addTask(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'url' => ['required', 'url'],
            'spider_enabled' => ['sometimes', 'boolean'],
            'ajax_spider_enabled' => ['sometimes', 'boolean'],
            'active_scan_enabled' => ['sometimes', 'boolean'],
            'delay_in_ms' => ['nullable', 'integer', 'min:0'],
        ]);

        $targetUrl = $validated['url'];
        $spiderEnabled = (bool) ($validated['spider_enabled'] ?? true);
        $ajaxSpiderEnabled = (bool) ($validated['ajax_spider_enabled'] ?? false);
        $activeScanEnabled = (bool) ($validated['active_scan_enabled'] ?? false);

        if (! $spiderEnabled && ! $ajaxSpiderEnabled && ! $activeScanEnabled) {
            return response()->json([
                'success' => false,
                'message' => 'Pilih minimal satu mode scan (spider, ajax spider, atau active scan).',
            ], 422);
        }

        // Scan hanya boleh untuk target yang sudah di-approve admin approver.
        $isVerified = Target::query()
            ->where('target_url', $targetUrl)
            ->where('is_verified', true)
            ->exists();

        if (! $isVerified) {
            return response()->json([
                'success' => false,
                'message' => 'Target has not been approved by an admin approver.',
            ], 403);
        }

        try {
            $tasks = [];

            // Opsional: atur delay/rate limit sebelum active scan berjalan
            if (isset($validated['delay_in_ms'])) {
                $this->callZap('/JSON/ascan/action/setOptionDelayInMs/', [
                    'Integer' => (int) $validated['delay_in_ms'],
                ]);
            }

            // 1. Standard Spider
            if ($spiderEnabled) {
                $res = $this->callZap('/JSON/spider/action/scan/', [
                    'url' => $targetUrl,
                    'recurse' => 'true',
                ]);

                if (! $res->successful()) {
                    return $this->handleZapFailure($targetUrl, $res);
                }

                $tasks['spider'] = $res->json();
            }

            // 2. AJAX Spider (untuk SPA / JS-heavy)
            if ($ajaxSpiderEnabled) {
                $res = $this->callZap('/JSON/ajaxSpider/action/scan/', [
                    'url' => $targetUrl,
                ]);

                if (! $res->successful()) {
                    return $this->handleZapFailure($targetUrl, $res);
                }

                $tasks['ajax_spider'] = $res->json();
            }

            // 3. Active Scan (pengujian kerentanan aktif)
            if ($activeScanEnabled) {
                $res = $this->callZap('/JSON/ascan/action/scan/', [
                    'url' => $targetUrl,
                    'recurse' => 'true',
                ]);

                if (! $res->successful()) {
                    return $this->handleZapFailure($targetUrl, $res);
                }

                $tasks['active_scan'] = $res->json();
            }

            return response()->json([
                'success' => true,
                'data' => $tasks,
            ]);
        } catch (Throwable $e) {
            NotificationService::toAll(
                'scan.failed',
                'Scan failed to start',
                'OWASP ZAP could not be reached for ' . $targetUrl . ': ' . $e->getMessage(),
                '/vulnerability/scan',
                ['target_url' => $targetUrl],
            );

            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    public function progressCheck(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'type' => ['required', 'in:spider,ajax_spider,ascan'],
            'scanId' => ['required_unless:type,ajax_spider', 'nullable', 'string'],
        ]);

        try {
            $response = match ($validated['type']) {
                'spider' => $this->callZap('/JSON/spider/view/status/', [
                    'scanId' => $validated['scanId'],
                ]),
                'ajax_spider' => $this->callZap('/JSON/ajaxSpider/view/status/'),
                'ascan' => $this->callZap('/JSON/ascan/view/status/', [
                    'scanId' => $validated['scanId'],
                ]),
            };

            if ($response->successful()) {
                return response()->json([
                    'success' => true,
                    'type' => $validated['type'],
                    'data' => $response->json(),
                ]);
            }

            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch scan progress from ZAP',
                'zap_error' => $response->json(),
            ], 502);
        } catch (Throwable $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    public function scanOWASP(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'url' => ['required', 'url'],
        ]);

        try {
            $response = $this->callZap('/JSON/core/view/alerts/', [
                'baseurl' => $validated['url'],
            ]);

            if ($response->successful()) {
                return response()->json([
                    'success' => true,
                    'data' => $response->json(),
                ]);
            }

            return response()->json([
                'success' => false,
                'message' => 'Failed to connect to ZAP',
                'zap_error' => $response->json(),
            ], 502);
        } catch (Throwable $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    public function scanOWASPShort(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'url' => ['required', 'url'],
        ]);

        try {
            $response = $this->callZap('/JSON/alert/view/alertsSummary/', [
                'baseurl' => $validated['url'],
            ]);

            if ($response->successful()) {
                return response()->json([
                    'success' => true,
                    'data' => $response->json(),
                ]);
            }

            return response()->json([
                'success' => false,
                'message' => 'Failed to connect to ZAP',
                'zap_error' => $response->json(),
            ], 502);
        } catch (Throwable $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    public function scanOWASPByRisk(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'url' => ['required', 'url'],
            'riskId' => ['required', 'integer', 'between:0,3'],
        ]);

        try {
            $response = $this->callZap('/JSON/core/view/alerts/', [
                'baseurl' => $validated['url'],
                'riskId' => $validated['riskId'],
            ]);

            if ($response->successful()) {
                return response()->json([
                    'success' => true,
                    'data' => $response->json(),
                ]);
            }

            return response()->json([
                'success' => false,
                'message' => 'Failed to connect to ZAP',
                'zap_error' => $response->json(),
            ], 502);
        } catch (Throwable $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    public function scanOWASPRateLimit(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'url' => ['required', 'url'],
            'start' => ['nullable', 'integer', 'min:0'],
            'count' => ['nullable', 'integer', 'min:1', 'max:500'],
        ]);

        try {
            $response = $this->callZap('/JSON/core/view/alerts/', [
                'baseurl' => $validated['url'],
                'start' => $validated['start'] ?? 0,
                'count' => $validated['count'] ?? 50,
            ]);

            if ($response->successful()) {
                return response()->json([
                    'success' => true,
                    'data' => $response->json(),
                ]);
            }

            return response()->json([
                'success' => false,
                'message' => 'Failed to connect to ZAP',
                'zap_error' => $response->json(),
            ], 502);
        } catch (Throwable $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    public function scanOWASPNetworkThrottle(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'integer' => ['required', 'integer', 'min:0'],
        ]);

        try {
            $response = $this->callZap('/JSON/ascan/action/setOptionDelayInMs/', [
                'Integer' => (int) $validated['integer'],
            ]);

            if ($response->successful()) {
                return response()->json([
                    'success' => true,
                    'data' => $response->json(),
                ]);
            }

            return response()->json([
                'success' => false,
                'message' => 'Failed to connect to ZAP',
                'zap_error' => $response->json(),
            ], 502);
        } catch (Throwable $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    private function handleZapFailure(string $targetUrl, Response $response): JsonResponse
    {
        NotificationService::toAll(
            'scan.failed',
            'Scan failed to start',
            'OWASP ZAP rejected the scan request for ' . $targetUrl . ' (HTTP ' . $response->status() . ').',
            '/vulnerability/scan',
            ['target_url' => $targetUrl],
        );

        return response()->json([
            'success' => false,
            'message' => 'Failed to connect to ZAP',
            'zap_error' => $response->json(),
        ], 502);
    }
}