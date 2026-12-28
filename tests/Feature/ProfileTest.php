<?php

use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;

/**
 * A real 1x1 PNG so the content-based image rules accept it without GD.
 */
function profilePng(): UploadedFile
{
    return UploadedFile::fake()->createWithContent(
        'avatar.png',
        base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='),
    );
}

test('a signed-in admin can open their own profile page', function () {
    $user = User::factory()->create(['role' => User::ROLE_CHECKER]);

    $this->actingAs($user)
        ->get(route('profile'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/ProfilePage')
            ->where('auth.user.email', $user->email)
            ->where('auth.user.avatar', null)
        );
});

test('guests cannot open the profile page', function () {
    $this->get(route('profile'))->assertRedirect(route('login'));
});

test('an admin can update their name email and password', function () {
    $user = User::factory()->create([
        'role' => User::ROLE_CHECKER,
        'password' => 'old-password',
    ]);
    $other = User::factory()->create();

    $this->actingAs($user)
        ->patch(route('profile.update'), [
            'name' => 'Updated Name',
            'email' => 'updated@example.com',
            'password' => 'new-password',
            'password_confirmation' => 'new-password',
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    $user->refresh();

    expect($user->name)->toBe('Updated Name')
        ->and($user->email)->toBe('updated@example.com')
        ->and(Hash::check('new-password', $user->password))->toBeTrue();

    // Blank password fields keep the current password.
    $this->actingAs($user)
        ->patch(route('profile.update'), [
            'name' => 'Updated Name',
            'email' => 'updated@example.com',
            'password' => '',
            'password_confirmation' => '',
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    expect(Hash::check('new-password', $user->refresh()->password))->toBeTrue();

    // Another account's email is rejected.
    $this->actingAs($user)
        ->patch(route('profile.update'), [
            'name' => 'Updated Name',
            'email' => $other->email,
        ])
        ->assertSessionHasErrors('email');

    // Mismatched confirmation is rejected.
    $this->actingAs($user)
        ->patch(route('profile.update'), [
            'name' => 'Updated Name',
            'email' => 'updated@example.com',
            'password' => 'another-password',
            'password_confirmation' => 'different-password',
        ])
        ->assertSessionHasErrors('password');
});

test('an admin can upload and replace their own profile photo', function () {
    Storage::fake('public');

    $user = User::factory()->create(['role' => User::ROLE_APPROVER]);

    $this->actingAs($user)
        ->post(route('profile.avatar.update'), [
            'avatar' => profilePng(),
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    $first = $user->refresh()->avatar_path;

    expect($first)->toStartWith('avatars/');
    Storage::disk('public')->assertExists($first);

    $this->actingAs($user)
        ->post(route('profile.avatar.update'), [
            'avatar' => UploadedFile::fake()->createWithContent(
                'replacement.png',
                file_get_contents(Storage::disk('public')->path($first)),
            ),
        ])
        ->assertRedirect();

    $second = $user->refresh()->avatar_path;

    expect($second)->not->toBe($first);
    Storage::disk('public')->assertExists($second);
    Storage::disk('public')->assertMissing($first);

    $this->actingAs($user)
        ->get(route('profile'))
        ->assertInertia(fn (Assert $page) => $page
            ->where('auth.user.avatar', Storage::disk('public')->url($second))
        );
});

test('profile photo rejects non-images and files over the php limit', function () {
    Storage::fake('public');

    $user = User::factory()->create(['role' => User::ROLE_CHECKER]);

    $this->actingAs($user)
        ->post(route('profile.avatar.update'), [
            'avatar' => UploadedFile::fake()->create('notes.txt', 1, 'text/plain'),
        ])
        ->assertSessionHasErrors('avatar');

    $this->actingAs($user)
        ->post(route('profile.avatar.update'), [
            'avatar' => new UploadedFile(
                __FILE__,
                'huge.png',
                'image/png',
                UPLOAD_ERR_INI_SIZE,
                true,
            ),
        ])
        ->assertSessionHasErrors('avatar');

    $message = session('errors')->getBag('default')->first('avatar');

    expect($message)
        ->toContain('server accepts')
        ->toContain(ini_get('upload_max_filesize'))
        ->and($user->refresh()->avatar_path)->toBeNull();
});

test('an admin can remove their own profile photo', function () {
    Storage::fake('public');

    $user = User::factory()->create(['role' => User::ROLE_CHECKER]);
    Storage::disk('public')->put('avatars/own.png', 'photo');
    $user->avatar_path = 'avatars/own.png';
    $user->save();

    $this->actingAs($user)
        ->delete(route('profile.avatar.destroy'))
        ->assertRedirect()
        ->assertSessionHas('success');

    expect($user->refresh()->avatar_path)->toBeNull();
    Storage::disk('public')->assertMissing('avatars/own.png');
});

test('a master can remove a subordinate photo but cannot replace it', function () {
    Storage::fake('public');

    $master = User::factory()->create(['role' => User::ROLE_MASTER]);
    $checker = User::factory()->create(['role' => User::ROLE_CHECKER]);
    $approver = User::factory()->create(['role' => User::ROLE_APPROVER]);
    $otherMaster = User::factory()->create(['role' => User::ROLE_MASTER]);

    Storage::disk('public')->put('avatars/checker.png', 'photo');
    $checker->avatar_path = 'avatars/checker.png';
    $checker->save();

    $this->actingAs($master)
        ->delete(route('register.avatar.destroy', $checker))
        ->assertRedirect();

    expect($checker->refresh()->avatar_path)->toBeNull();
    Storage::disk('public')->assertMissing('avatars/checker.png');

    Storage::disk('public')->put('avatars/approver.png', 'photo');
    $approver->avatar_path = 'avatars/approver.png';
    $approver->save();

    Storage::disk('public')->put('avatars/other-master.png', 'photo');
    $otherMaster->avatar_path = 'avatars/other-master.png';
    $otherMaster->save();

    // Masters cannot clear another master's photo through this action.
    $this->actingAs($master)
        ->delete(route('register.avatar.destroy', $otherMaster))
        ->assertForbidden();

    expect($otherMaster->refresh()->avatar_path)->toBe('avatars/other-master.png');

    // Checkers and approvers cannot remove anyone's photo.
    $this->actingAs($checker)
        ->delete(route('register.avatar.destroy', $approver))
        ->assertForbidden();

    $this->actingAs($approver)
        ->delete(route('register.avatar.destroy', $approver))
        ->assertForbidden();

    expect($approver->refresh()->avatar_path)->toBe('avatars/approver.png');

    // A master upload only ever changes their own photo.
    $this->actingAs($master)
        ->post(route('profile.avatar.update'), [
            'avatar' => profilePng(),
            'user_id' => $checker->id,
        ])
        ->assertRedirect();

    expect($checker->refresh()->avatar_path)->toBeNull()
        ->and($master->refresh()->avatar_path)->not->toBeNull();
});

test('the accounts page exposes avatars to the master who manages them', function () {
    Storage::fake('public');

    $master = User::factory()->create(['role' => User::ROLE_MASTER]);
    $checker = User::factory()->create(['role' => User::ROLE_CHECKER]);
    $checker->avatar_path = 'avatars/listed.png';
    $checker->save();

    $response = $this->actingAs($master)->get(route('register'));

    $response->assertOk();

    $listed = collect($response->viewData('page')['props']['users'])
        ->firstWhere('id', $checker->id);

    expect($listed['avatar'])->toBe('/storage/avatars/listed.png');
});
