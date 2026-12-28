<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Services\NotificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class RegisterController extends Controller
{
    /**
     * Show the account registration page with the list of admin accounts.
     *
     * Registration is administrator-driven: only an admin_master can provision
     * accounts, so public self-registration is intentionally unavailable.
     */
    public function index(Request $request): Response
    {
        abort_unless($request->user()?->isMaster() ?? false, 403);

        $users = User::query()
            ->withCount([
                'createdTargets',
                'vulnerabilityReviews',
                'approvedVulnerabilities',
                'generatedReports',
            ])
            ->latest()
            ->get()
            ->map(function (User $user): array {
                $blockedReason = $this->deleteBlockedReason([
                    'target' => $user->created_targets_count,
                    'vulnerability review' => $user->vulnerability_reviews_count,
                    'approved vulnerability' => $user->approved_vulnerabilities_count,
                    'report' => $user->generated_reports_count,
                ]);

                return [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'role' => $user->role,
                    'avatar' => $user->avatar,
                    'canDelete' => $blockedReason === null,
                    'deleteBlockedReason' => $blockedReason,
                    'createdAtFormatted' => $user->created_at?->format('d M Y, H:i T') ?? 'N/A',
                ];
            })
            ->values()
            ->all();

        return Inertia::render('Admin/RegisterPage', [
            'users' => $users,
        ]);
    }

    /**
     * Create a new admin account.
     */
    public function store(Request $request): RedirectResponse
    {
        abort_unless($request->user()?->isMaster() ?? false, 403);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'role' => ['required', 'in:admin_checker,admin_approver,admin_master'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        $user = User::query()->create($validated);

        NotificationService::toUser(
            $user,
            'account.created',
            'Account provisioned',
            'Your LyneFox administrator account was created by '.$request->user()->name.'.',
            '/',
            ['role' => $user->role],
        );

        NotificationService::toRoles(
            ['admin_master'],
            'account.provisioned',
            'New administrator account',
            $user->name.' ('.$user->email.') was provisioned with role '.$user->role.'.',
            '/register',
            ['user_id' => $user->id],
            $request->user()->id,
        );

        return back()->with(
            'success',
            'Account '.$validated['email'].' created successfully.',
        );
    }

    /**
     * Remove an administrator account (master only, never self).
     */
    public function destroy(Request $request, User $user): RedirectResponse
    {
        abort_unless($request->user()?->isMaster() ?? false, 403);
        abort_if($request->user()->is($user), 422, 'You cannot delete your own account.');

        $blockedReason = $this->deleteBlockedReason([
            'target' => $user->createdTargets()->count(),
            'vulnerability review' => $user->vulnerabilityReviews()->count(),
            'approved vulnerability' => $user->approvedVulnerabilities()->count(),
            'report' => $user->generatedReports()->count(),
        ]);

        if ($blockedReason !== null) {
            return back()->with('error', $blockedReason);
        }

        if ($user->avatar_path !== null) {
            Storage::disk('public')->delete($user->avatar_path);
        }

        $user->delete();

        return back()->with('success', 'Account '.$user->email.' removed.');
    }

    /**
     * @param  array<string, int>  $counts
     */
    private function deleteBlockedReason(array $counts): ?string
    {
        $linked = [];

        foreach ($counts as $label => $count) {
            if ($count > 0) {
                $linked[] = $count.' '.$label.($count === 1 ? '' : 's');
            }
        }

        if ($linked === []) {
            return null;
        }

        return 'This account cannot be deleted because it is still linked to '.implode(', ', $linked).'.';
    }
}
