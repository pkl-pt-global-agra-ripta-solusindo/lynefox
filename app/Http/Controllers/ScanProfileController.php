<?php

namespace App\Http\Controllers;

use App\Models\ScanProfile;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class ScanProfileController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()?->isMaster() ?? false, 403);

        $profiles = ScanProfile::query()
            ->withCount(['scanJobs', 'targets'])
            ->orderBy('id')
            ->get()
            ->map(static fn (ScanProfile $profile): array => [
                'id' => $profile->id,
                'name' => $profile->name,
                'zapScanPolicy' => $profile->zap_scan_policy,
                'spiderEnabled' => $profile->spider_enabled,
                'ajaxSpiderEnabled' => $profile->ajax_spider_enabled,
                'activeScanEnabled' => $profile->active_scan_enabled,
                'maxDurationMinutes' => $profile->max_duration_minutes,
                'scanJobsCount' => $profile->scan_jobs_count,
                'targetsCount' => $profile->targets_count,
                'updatedAtHuman' => $profile->updated_at?->format('d M Y, H:i') ?? 'N/A',
            ])
            ->values()
            ->all();

        return Inertia::render('Admin/ScanProfilePage', [
            'profiles' => $profiles,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        abort_unless($request->user()?->isMaster() ?? false, 403);

        ScanProfile::query()->create($this->validateProfile($request));

        return back()->with('success', 'Scan profile created.');
    }

    public function update(Request $request, ScanProfile $scanProfile): RedirectResponse
    {
        abort_unless($request->user()?->isMaster() ?? false, 403);

        $scanProfile->update($this->validateProfile($request, $scanProfile));

        return back()->with('success', 'Scan profile updated.');
    }

    public function destroy(Request $request, ScanProfile $scanProfile): RedirectResponse
    {
        abort_unless($request->user()?->isMaster() ?? false, 403);

        // Scan jobs cascade on delete, so deleting a used profile would wipe scan history.
        if ($scanProfile->scanJobs()->exists()) {
            return back()->with('error', 'This profile is used by scan history and cannot be deleted.');
        }

        $scanProfile->delete();

        return back()->with('success', 'Scan profile deleted.');
    }

    /**
     * @return array<string, mixed>
     */
    private function validateProfile(Request $request, ?ScanProfile $profile = null): array
    {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('scan_profiles', 'name')->ignore($profile?->id),
            ],
            'zap_scan_policy' => ['required', 'string', 'max:255'],
            'spider_enabled' => ['required', 'boolean'],
            'ajax_spider_enabled' => ['required', 'boolean'],
            'active_scan_enabled' => ['required', 'boolean'],
            'max_duration_minutes' => ['required', 'integer', 'min:1', 'max:1440'],
        ]);

        if (! $validated['spider_enabled'] && ! $validated['ajax_spider_enabled'] && ! $validated['active_scan_enabled']) {
            throw ValidationException::withMessages([
                'spider_enabled' => 'Enable at least one scan step.',
            ]);
        }

        return $validated;
    }
}
