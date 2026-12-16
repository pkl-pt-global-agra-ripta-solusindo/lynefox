<?php

use App\Models\ScanJob;
use App\Models\ScanProfile;
use App\Models\Target;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function customProfilePayload(array $overrides = []): array
{
    return array_merge([
        'name' => 'Custom Profile',
        'zap_scan_policy' => 'Default Policy',
        'spider_enabled' => true,
        'ajax_spider_enabled' => false,
        'active_scan_enabled' => false,
        'max_duration_minutes' => 20,
    ], $overrides);
}

test('only a master can manage scan profiles', function () {
    $checker = User::factory()->create(['role' => User::ROLE_CHECKER]);

    $this->actingAs($checker)->get(route('scan-profiles.index'))->assertForbidden();
    $this->actingAs($checker)->post(route('scan-profiles.store'), customProfilePayload())->assertForbidden();

    expect(ScanProfile::count())->toBe(0);
});

test('a master can create a scan profile', function () {
    $master = User::factory()->create(['role' => User::ROLE_MASTER]);

    $this->actingAs($master)
        ->post(route('scan-profiles.store'), customProfilePayload())
        ->assertRedirect();

    $profile = ScanProfile::query()->firstOrFail();

    expect($profile->name)->toBe('Custom Profile')
        ->and($profile->zap_scan_policy)->toBe('Default Policy')
        ->and($profile->spider_enabled)->toBeTrue()
        ->and($profile->ajax_spider_enabled)->toBeFalse()
        ->and($profile->active_scan_enabled)->toBeFalse()
        ->and($profile->max_duration_minutes)->toBe(20);
});

test('a scan profile must enable at least one step', function () {
    $master = User::factory()->create(['role' => User::ROLE_MASTER]);

    $this->actingAs($master)
        ->post(route('scan-profiles.store'), customProfilePayload([
            'spider_enabled' => false,
            'ajax_spider_enabled' => false,
            'active_scan_enabled' => false,
        ]))
        ->assertSessionHasErrors('spider_enabled');

    expect(ScanProfile::count())->toBe(0);
});

test('a master can update a scan profile', function () {
    $master = User::factory()->create(['role' => User::ROLE_MASTER]);
    $profile = ScanProfile::create(customProfilePayload());

    $this->actingAs($master)
        ->patch(route('scan-profiles.update', $profile), customProfilePayload([
            'name' => 'Renamed Profile',
            'max_duration_minutes' => 45,
        ]))
        ->assertRedirect();

    expect($profile->refresh()->name)->toBe('Renamed Profile')
        ->and($profile->max_duration_minutes)->toBe(45);
});

test('a profile with scan history cannot be deleted', function () {
    $master = User::factory()->create(['role' => User::ROLE_MASTER]);
    $profile = ScanProfile::create(customProfilePayload(['name' => 'Used Profile']));

    $target = new Target([
        'name' => 'internal.test',
        'target_url' => 'http://internal.test',
        'target_type' => 'web',
        'environment' => 'staging',
        'is_verified' => true,
    ]);
    $target->creator()->associate($master);
    $target->save();

    $job = new ScanJob([
        'zap_scan_id' => '1',
        'status' => 'queued',
        'progress' => 0,
    ]);
    $job->target()->associate($target);
    $job->scanProfile()->associate($profile);
    $job->save();

    $this->actingAs($master)
        ->delete(route('scan-profiles.destroy', $profile))
        ->assertRedirect();

    expect(ScanProfile::query()->whereKey($profile->id)->exists())->toBeTrue();

    $unused = ScanProfile::create(customProfilePayload(['name' => 'Unused Profile']));

    $this->actingAs($master)
        ->delete(route('scan-profiles.destroy', $unused))
        ->assertRedirect();

    expect(ScanProfile::query()->whereKey($unused->id)->exists())->toBeFalse();
});
