<?php

namespace App\Http\Middleware;

use App\Models\Target;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $user = $request->user();

        $notifications = $user === null
            ? []
            : $user->systemNotifications()
                ->latest('created_at')
                ->latest('id')
                ->take(15)
                ->get()
                ->map(fn ($notification): array => $notification->toInboxArray())
                ->all();

        $unreadNotifications = $user === null
            ? 0
            : $user->systemNotifications()->unread()->count();

        $totalTargets = Target::query()->count();
        $verifiedTargets = Target::query()->where('is_verified', true)->count();

        $uploadLimits = array_filter([
            (int) ini_parse_quantity((string) ini_get('upload_max_filesize')),
            (int) ini_parse_quantity((string) ini_get('post_max_size')),
        ], static fn (int $bytes): bool => $bytes > 0);

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'auth' => [
                'user' => $user,
            ],
            'notifications' => $notifications,
            'unreadNotifications' => $unreadNotifications,
            'system' => [
                'appName' => config('app.name', 'LyneFox'),
                'appUrl' => $request->getSchemeAndHttpHost(),
                'version' => config('app.version', '1.0.0'),
                'timezone' => config('app.timezone'),
                'zapConfigured' => filled(config('services.zap.url')),
                'zapEndpoint' => config('services.zap.url'),
                'uploadMaxBytes' => $uploadLimits === [] ? null : min($uploadLimits),
                'scope' => [
                    'total' => $totalTargets,
                    'verified' => $verifiedTargets,
                    'coverage' => $totalTargets > 0
                        ? (int) round(($verifiedTargets / $totalTargets) * 100)
                        : 0,
                ],
            ],
            'flash' => [
                'success' => fn (): ?string => $request->session()->get('success'),
                'error' => fn (): ?string => $request->session()->get('error'),
                'malwareScan' => fn (): ?array => $request->session()->get('malwareScan'),
            ],
        ];
    }
}
