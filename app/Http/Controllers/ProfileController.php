<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\File\UploadedFile;

class ProfileController extends Controller
{
    /**
     * Show the signed-in administrator's own profile.
     */
    public function edit(): Response
    {
        return Inertia::render('Admin/ProfilePage');
    }

    /**
     * Update the signed-in administrator's own name, email, and password.
     */
    public function update(Request $request): RedirectResponse
    {
        $user = $request->user();

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => [
                'required',
                'email',
                'max:255',
                Rule::unique('users', 'email')->ignore($user->id),
            ],
            'password' => ['nullable', 'string', 'min:8', 'confirmed'],
        ]);

        $user->name = $validated['name'];
        $user->email = $validated['email'];

        if (filled($validated['password'] ?? null)) {
            $user->password = $validated['password'];
        }

        $user->save();

        return back()->with('success', 'Profile updated.');
    }

    /**
     * Upload a profile photo for the signed-in administrator only.
     */
    public function updateAvatar(Request $request): RedirectResponse
    {
        // PHP drops files above upload_max_filesize before validation runs.
        $upload = $request->files->get('avatar');

        if ($upload instanceof UploadedFile && $upload->getError() === UPLOAD_ERR_INI_SIZE) {
            throw ValidationException::withMessages([
                'avatar' => 'Profile photo is larger than this server accepts (max '.ini_get('upload_max_filesize').'B). Compress or resize it, or raise upload_max_filesize in php.ini.',
            ]);
        }

        $validated = $request->validate([
            'avatar' => ['required', 'image', 'mimes:png,jpg,jpeg,webp', 'max:2048'],
        ]);

        $user = $request->user();
        $previous = $user->avatar_path;

        $user->avatar_path = $validated['avatar']->store('avatars', 'public');
        $user->save();

        if ($previous !== null && $previous !== $user->avatar_path) {
            Storage::disk('public')->delete($previous);
        }

        return back()->with('success', 'Profile photo updated.');
    }

    /**
     * Remove the signed-in administrator's own photo.
     */
    public function destroyOwnAvatar(Request $request): RedirectResponse
    {
        $this->clearAvatar($request->user());

        return back()->with('success', 'Profile photo removed.');
    }

    /**
     * Remove a subordinate administrator's photo (master only). A master can
     * never upload a replacement for someone else, only clear it.
     */
    public function destroyAvatar(Request $request, User $user): RedirectResponse
    {
        abort_unless($request->user()?->isMaster() ?? false, 403);
        abort_unless(
            in_array($user->role, [User::ROLE_CHECKER, User::ROLE_APPROVER], true),
            403,
            'A master can only remove photos of checker or approver accounts.',
        );

        $this->clearAvatar($user);

        return back()->with('success', 'Profile photo removed for '.$user->name.'.');
    }

    private function clearAvatar(User $user): void
    {
        if ($user->avatar_path === null) {
            return;
        }

        Storage::disk('public')->delete($user->avatar_path);
        $user->avatar_path = null;
        $user->save();
    }
}
