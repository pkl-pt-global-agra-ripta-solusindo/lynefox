<?php

namespace App\Providers;

use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->configureDefaults();
        $this->configurePortableUrl();
    }

    /**
     * Keep generated URLs portable.
     *
     * When APP_URL is empty or still points at a loopback host, use the host
     * the browser actually requested. This lets one build move between
     * localhost, a LAN IP such as 192.168.x.x, and a public domain unchanged.
     */
    protected function configurePortableUrl(): void
    {
        if (app()->runningInConsole()) {
            return;
        }

        $configured = (string) config('app.url');
        $host = parse_url($configured, PHP_URL_HOST);
        $isLoopback = in_array($host, ['localhost', '127.0.0.1', '::1', '[::1]'], true);

        if ($configured !== '' && ! $isLoopback) {
            return;
        }

        $request = request();
        $requestedRoot = $request->getSchemeAndHttpHost();

        if ($requestedRoot === '') {
            return;
        }

        config(['app.url' => $requestedRoot]);
        URL::forceRootUrl($requestedRoot);
    }

    /**
     * Configure default behaviors for production-ready applications.
     */
    protected function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(fn (): ?Password => app()->isProduction()
            ? Password::min(12)
                ->mixedCase()
                ->letters()
                ->numbers()
                ->symbols()
                ->uncompromised()
            : null,
        );
    }
}
