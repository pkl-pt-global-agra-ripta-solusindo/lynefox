<?php

namespace App\Http\Controllers;

use App\Models\SystemNotification;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class NotificationController extends Controller
{
    /**
     * Mark a single notification as read. Users can only touch their own inbox.
     */
    public function markRead(Request $request, SystemNotification $notification): RedirectResponse
    {
        abort_unless($notification->user_id === $request->user()?->id, 403);

        $notification->markAsRead();

        return back();
    }

    /**
     * Mark every unread notification for the current user as read.
     */
    public function markAllRead(Request $request): RedirectResponse
    {
        $request->user()
            ?->systemNotifications()
            ->unread()
            ->update(['read_at' => now()]);

        return back();
    }

    /**
     * Clear the whole inbox for the current user.
     */
    public function destroyAll(Request $request): RedirectResponse
    {
        $request->user()?->systemNotifications()->delete();

        return back();
    }
}
