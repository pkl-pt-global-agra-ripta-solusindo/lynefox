<?php

use App\Models\Target;
use App\Models\User;
use Illuminate\Support\Facades\Storage;

test('a master cannot delete an account that still owns targets', function () {
    $master = User::factory()->create(['role' => User::ROLE_MASTER]);
    $checker = User::factory()->create(['role' => User::ROLE_CHECKER]);

    $target = new Target([
        'name' => 'Linked Target',
        'target_url' => 'https://linked.example.test',
        'target_type' => 'web',
        'environment' => 'production',
    ]);
    $target->creator()->associate($checker);
    $target->save();

    $this->actingAs($master)
        ->delete(route('register.destroy', $checker))
        ->assertRedirect()
        ->assertSessionHas('error');

    expect(User::query()->whereKey($checker->id)->exists())->toBeTrue();

    $response = $this->actingAs($master)->get(route('register'));
    $listed = collect($response->viewData('page')['props']['users'])
        ->firstWhere('id', $checker->id);

    expect($listed['canDelete'])->toBeFalse()
        ->and($listed['deleteBlockedReason'])->toContain('1 target');
});

test('a master can delete an unused account and its photo', function () {
    Storage::fake('public');

    $master = User::factory()->create(['role' => User::ROLE_MASTER]);
    $unused = User::factory()->create(['role' => User::ROLE_CHECKER]);
    Storage::disk('public')->put('avatars/unused.png', 'photo');
    $unused->avatar_path = 'avatars/unused.png';
    $unused->save();

    $this->actingAs($master)
        ->delete(route('register.destroy', $unused))
        ->assertRedirect()
        ->assertSessionHas('success');

    expect(User::query()->whereKey($unused->id)->exists())->toBeFalse();
    Storage::disk('public')->assertMissing('avatars/unused.png');
});
