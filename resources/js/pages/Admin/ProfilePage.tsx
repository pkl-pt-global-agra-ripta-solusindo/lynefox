import { type FormEvent, useRef, useState } from 'react';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import ConfirmDialog from '@/components/ConfirmDialog';

const ROLE_LABEL: Record<string, string> = {
    admin_master: 'Master Admin',
    admin_approver: 'Approver',
    admin_checker: 'Checker',
};

export default function ProfilePage() {
    const user = usePage().props.auth?.user;

    const fileInput = useRef<HTMLInputElement>(null);
    const [uploading, setUploading] = useState(false);
    const [removingAvatar, setRemovingAvatar] = useState(false);
    const [confirmRemoveAvatar, setConfirmRemoveAvatar] = useState(false);
    const [avatarError, setAvatarError] = useState<string | null>(null);

    const { data, setData, patch, processing, errors, reset } = useForm({
        name: user?.name ?? '',
        email: user?.email ?? '',
        password: '',
        password_confirmation: '',
    });

    const initials =
        (user?.name ?? 'User')
            .trim()
            .split(/\s+/)
            .map((word) => word[0])
            .join('')
            .slice(0, 2)
            .toUpperCase() || 'U';

    const submitProfile = (event: FormEvent) => {
        event.preventDefault();

        patch('/profile', {
            preserveScroll: true,
            onSuccess: () => reset('password', 'password_confirmation'),
        });
    };

    const uploadAvatar = (file: File | null) => {
        if (!file || uploading) {
            return;
        }

        setAvatarError(null);
        setUploading(true);

        router.post(
            '/profile/avatar',
            { avatar: file },
            {
                forceFormData: true,
                preserveScroll: true,
                onError: (serverErrors) => {
                    setAvatarError(
                        serverErrors.avatar ??
                            'Unable to upload profile photo.',
                    );
                },
                onFinish: () => {
                    setUploading(false);

                    if (fileInput.current) {
                        fileInput.current.value = '';
                    }
                },
            },
        );
    };

    const removeAvatar = () => {
        setConfirmRemoveAvatar(false);
        setAvatarError(null);
        setRemovingAvatar(true);

        router.delete('/profile/avatar', {
            preserveScroll: true,
            onError: () => setAvatarError('Unable to remove profile photo.'),
            onFinish: () => setRemovingAvatar(false),
        });
    };

    return (
        <div className="flex w-full flex-col space-y-8 pb-16">
            <Head title="My Profile" />

            {/* Header */}
            <div className="space-y-1.5 pt-4">
                <h1 className="text-2xl font-bold tracking-tight text-[#fafafa] lg:text-3xl">
                    My Profile
                </h1>
                <p className="max-w-2xl text-sm leading-relaxed text-[#a1a1aa]">
                    Update your personal details, password, and profile photo.
                    Each administrator uploads and manages their own photo.
                </p>
            </div>

            {/* Profile Photo Card */}
            <div className="rounded-xl border border-white/5 bg-[#121216] p-6 shadow-sm lg:p-7">
                <div className="mb-5 flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[22px] text-[#38bdf8]">
                        account_circle
                    </span>
                    <h2 className="text-lg font-semibold text-[#fafafa]">
                        Profile Photo
                    </h2>
                </div>

                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                    {user?.avatar ? (
                        <img
                            src={user.avatar}
                            alt={`${user?.name ?? 'User'} profile photo`}
                            className="h-24 w-24 shrink-0 rounded-full border border-white/10 object-cover"
                        />
                    ) : (
                        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0066ff] to-[#38bdf8] text-2xl font-bold text-white">
                            {initials}
                        </div>
                    )}

                    <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                disabled={uploading || removingAvatar}
                                onClick={() => fileInput.current?.click()}
                                className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#38bdf8] px-4 text-sm font-medium text-[#00113f] shadow-sm transition-all hover:brightness-110 active:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <span className="material-symbols-outlined text-[18px]">
                                    photo_camera
                                </span>
                                {uploading ? 'Uploading...' : 'Upload Photo'}
                            </button>

                            {user?.avatar && (
                                <button
                                    type="button"
                                    disabled={uploading || removingAvatar}
                                    onClick={() => setConfirmRemoveAvatar(true)}
                                    className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-red-500/25 px-4 text-sm font-medium text-[#fca5a5] transition-colors hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    <span className="material-symbols-outlined text-[18px]">
                                        delete
                                    </span>
                                    {removingAvatar
                                        ? 'Removing...'
                                        : 'Remove Photo'}
                                </button>
                            )}
                        </div>

                        <p className="text-xs text-[#71717a]">
                            PNG, JPG, or WebP, up to 2 MB. A new upload replaces
                            the previous photo.
                        </p>

                        {avatarError && (
                            <p className="text-xs text-[#ef4444]">
                                {avatarError}
                            </p>
                        )}

                        <input
                            ref={fileInput}
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            className="hidden"
                            onChange={(event) =>
                                uploadAvatar(event.target.files?.[0] ?? null)
                            }
                        />
                    </div>
                </div>
            </div>

            {/* Account Details Card */}
            <div className="rounded-xl border border-white/5 bg-[#121216] p-6 shadow-sm lg:p-7">
                <div className="mb-5 flex items-baseline justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                        <span className="material-symbols-outlined text-[22px] text-[#38bdf8]">
                            badge
                        </span>
                        <h2 className="text-lg font-semibold text-[#fafafa]">
                            Account Details
                        </h2>
                    </div>
                    <span className="rounded bg-[#09090b] px-2.5 py-1 font-mono text-[11px] text-[#34d399]">
                        {ROLE_LABEL[user?.role ?? ''] ?? user?.role ?? 'Admin'}
                    </span>
                </div>

                <form onSubmit={submitProfile} className="space-y-5">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div>
                            <label
                                htmlFor="profile-name"
                                className="mb-2 block text-xs font-medium text-[#fafafa]"
                            >
                                Full Name
                            </label>
                            <input
                                id="profile-name"
                                type="text"
                                value={data.name}
                                onChange={(event) =>
                                    setData('name', event.target.value)
                                }
                                autoComplete="name"
                                required
                                className="h-11 w-full rounded-lg bg-[#09090b] px-4 text-sm text-[#fafafa] transition-colors outline-none placeholder:text-[#71717a] focus:bg-[#18181b] focus:ring-1 focus:ring-[#38bdf8]"
                            />
                            {errors.name && (
                                <p className="mt-1.5 text-xs text-[#ef4444]">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="profile-email"
                                className="mb-2 block text-xs font-medium text-[#fafafa]"
                            >
                                Email Address
                            </label>
                            <input
                                id="profile-email"
                                type="email"
                                value={data.email}
                                onChange={(event) =>
                                    setData('email', event.target.value)
                                }
                                autoComplete="email"
                                required
                                className="h-11 w-full rounded-lg bg-[#09090b] px-4 text-sm text-[#fafafa] transition-colors outline-none placeholder:text-[#71717a] focus:bg-[#18181b] focus:ring-1 focus:ring-[#38bdf8]"
                            />
                            {errors.email && (
                                <p className="mt-1.5 text-xs text-[#ef4444]">
                                    {errors.email}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="border-t border-white/5 pt-5">
                        <p className="mb-4 text-xs text-[#71717a]">
                            Leave both password fields blank to keep your
                            current password.
                        </p>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="profile-password"
                                    className="mb-2 block text-xs font-medium text-[#fafafa]"
                                >
                                    New Password
                                </label>
                                <input
                                    id="profile-password"
                                    type="password"
                                    value={data.password}
                                    onChange={(event) =>
                                        setData('password', event.target.value)
                                    }
                                    placeholder="Minimum 8 characters"
                                    autoComplete="new-password"
                                    className="h-11 w-full rounded-lg bg-[#09090b] px-4 text-sm text-[#fafafa] transition-colors outline-none placeholder:text-[#71717a] focus:bg-[#18181b] focus:ring-1 focus:ring-[#38bdf8]"
                                />
                                {errors.password && (
                                    <p className="mt-1.5 text-xs text-[#ef4444]">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="profile-password-confirmation"
                                    className="mb-2 block text-xs font-medium text-[#fafafa]"
                                >
                                    Confirm New Password
                                </label>
                                <input
                                    id="profile-password-confirmation"
                                    type="password"
                                    value={data.password_confirmation}
                                    onChange={(event) =>
                                        setData(
                                            'password_confirmation',
                                            event.target.value,
                                        )
                                    }
                                    placeholder="Re-enter new password"
                                    autoComplete="new-password"
                                    className="h-11 w-full rounded-lg bg-[#09090b] px-4 text-sm text-[#fafafa] transition-colors outline-none placeholder:text-[#71717a] focus:bg-[#18181b] focus:ring-1 focus:ring-[#38bdf8]"
                                />
                                {errors.password_confirmation && (
                                    <p className="mt-1.5 text-xs text-[#ef4444]">
                                        {errors.password_confirmation}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#38bdf8] px-6 text-sm font-medium text-[#00113f] shadow-sm transition-all hover:brightness-110 active:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <span className="material-symbols-outlined text-[18px]">
                                save
                            </span>
                            {processing ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>

            <ConfirmDialog
                open={confirmRemoveAvatar}
                title="Remove profile photo?"
                description="Your current profile photo will be removed from this account. You can upload a new one at any time."
                confirmLabel="Remove Photo"
                onConfirm={removeAvatar}
                onCancel={() => setConfirmRemoveAvatar(false)}
            />
        </div>
    );
}
