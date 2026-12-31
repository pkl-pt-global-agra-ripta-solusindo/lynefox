<?php

use App\Models\User;
use Database\Seeders\PentestDataSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

test('admin pages load real seeded data from controllers', function () {
    $this->seed(PentestDataSeeder::class);

    $this->actingAs(User::query()->where('role', User::ROLE_MASTER)->firstOrFail());

    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/GlobalPage')
            ->has('audits', 2)
            ->has('trendSeries', 3)
            ->where('summary.totalRepositories', 2)
        );

    $this->get(route('management'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/ManagementPage')
            ->has('targets', 2)
            ->has('scanProfiles', 3)
        );

    $this->get(route('scan'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/ScanPage')
            ->has('targets', 2)
            ->has('scanProfiles', 3)
            ->has('recentScans', 2)
            ->where('activeScan.status', 'queued')
        );

    $this->get(route('scan-profiles.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/ScanProfilePage')
            ->has('profiles', 3)
        );

    $this->get(route('vulnerability'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/VulnerabilityPage')
            ->has('vulnerabilities', 5)
            ->has('targets', 2)
        );

    $this->get(route('report'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/ReportPage')
            ->has('projects', 2)
            ->has('reports', 1)
            ->where('overview.totalMitigated', 1)
        );

});

test('malware pages render for authenticated users', function () {
    $master = User::factory()->create(['role' => User::ROLE_MASTER]);

    $this->actingAs($master);

    foreach ([
        '/malware/dashboard' => 'Admin/MalwareDashboardPage',
        '/malware/targets' => 'Admin/MalwareManagementPage',
        '/malware/scan' => 'Admin/MalwareScanPage',
        '/malware/findings' => 'Admin/MalwareFindingsPage',
        '/malware/reports' => 'Admin/MalwareReportPage',
        '/malware/scan-profiles' => 'Admin/MalwareScanProfilePage',
    ] as $url => $component) {
        $this->get($url)
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component($component));
    }
});

test('legacy urls redirect to their mode pages', function () {
    $this->actingAs(User::factory()->create());

    $this->get('/')->assertRedirect('/vulnerability/dashboard');
    $this->get('/management')->assertRedirect('/vulnerability/targets');
    $this->get('/scan')->assertRedirect('/vulnerability/scan');
    $this->get('/vulnerability')->assertRedirect('/vulnerability/findings');
    $this->get('/reports')->assertRedirect('/vulnerability/reports');
    $this->get('/malware')->assertRedirect('/malware/scan');
});

test('malware scan and scan profile pages keep role restrictions', function () {
    $checker = User::factory()->create(['role' => User::ROLE_CHECKER]);

    $this->actingAs($checker)->get('/malware/scan')->assertOk();
    $this->actingAs($checker)->get('/malware/scan-profiles')->assertForbidden();
});
