<?php

namespace App\Services;

use App\Models\SystemNotification;
use App\Models\User;
use Illuminate\Support\Collection;

/**
 * Creates in-app notifications from real application events.
 *
 * Design goals:
 *  - one inbox row per recipient, so read/unread state is per user;
 *  - role-based fan-out (checker / approver / master);
 *  - never throw into the calling flow: a notification failure must not make
 *    a scan, approval, or account creation fail.
 */
class NotificationService
{
    /**
     * Send a notification to every user whose role is in the given list.
     *
     * @param  list<string>  $roles
     * @param  array<string, mixed>  $data
     */
    public static function toRoles(
        array $roles,
        string $type,
        string $title,
        string $message,
        ?string $link = null,
        array $data = [],
        ?int $exceptUserId = null,
    ): void {
        try {
            $recipients = User::query()
                ->whereIn('role', $roles)
                ->when($exceptUserId !== null, fn ($query) => $query->whereKeyNot($exceptUserId))
                ->get();

            self::createMany($recipients, $type, $title, $message, $link, $data);
        } catch (\Throwable $e) {
            report($e);
        }
    }

    /**
     * Send a notification to a specific user.
     *
     * @param  array<string, mixed>  $data
     */
    public static function toUser(
        User $user,
        string $type,
        string $title,
        string $message,
        ?string $link = null,
        array $data = [],
    ): void {
        try {
            $user->systemNotifications()->create([
                'type' => $type,
                'title' => $title,
                'message' => $message,
                'link' => $link,
                'data' => $data ?: null,
            ]);
        } catch (\Throwable $e) {
            report($e);
        }
    }

    /**
     * Broadcast to every administrator account.
     *
     * @param  array<string, mixed>  $data
     */
    public static function toAll(
        string $type,
        string $title,
        string $message,
        ?string $link = null,
        array $data = [],
        ?int $exceptUserId = null,
    ): void {
        try {
            $recipients = User::query()
                ->when($exceptUserId !== null, fn ($query) => $query->whereKeyNot($exceptUserId))
                ->get();

            self::createMany($recipients, $type, $title, $message, $link, $data);
        } catch (\Throwable $e) {
            report($e);
        }
    }

    /**
     * @param  Collection<int, User>  $recipients
     * @param  array<string, mixed>  $data
     */
    private static function createMany(
        Collection $recipients,
        string $type,
        string $title,
        string $message,
        ?string $link,
        array $data,
    ): void {
        if ($recipients->isEmpty()) {
            return;
        }

        try {
            $now = now();

            SystemNotification::query()->insert(
                $recipients->map(fn (User $user): array => [
                    'user_id' => $user->id,
                    'type' => $type,
                    'title' => $title,
                    'message' => $message,
                    'link' => $link,
                    'data' => $data === [] ? null : json_encode($data),
                    'read_at' => null,
                    'created_at' => $now,
                    'updated_at' => $now,
                ])->all(),
            );
        } catch (\Throwable $e) {
            report($e);
        }
    }
}
