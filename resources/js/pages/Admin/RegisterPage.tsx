import { type FormEvent, useState } from 'react';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import ConfirmDialog from '@/components/ConfirmDialog';
import type { UserRole } from '@/types/auth';

interface RegisteredUserRow {
    id: number;
    name: string;
    email: string;
    role: UserRole;
    avatar: string | null;
    canDelete: boolean;
    deleteBlockedReason: string | null;
    createdAtFormatted: string;
}

interface RegisterPageProps {
    users: RegisteredUserRow[];
}

const ROLE_OPTIONS: {
    value: UserRole;
    label: string;
    description: string;
    badgeClass: string;
}[] = [
    {
        value: 'admin_checker',
        label: 'Admin Checker',
        description: 'Add targets and submit remediation fixes',
        badgeClass: 'bg-[#1e1e22] text-[#a1a1aa]',
    },
    {
        value: 'admin_approver',
        label: 'Admin Approver',
        description: 'Verify targets and approve or reject fixes',
        badgeClass: 'bg-[#3b1111]/60 text-[#fca5a5]',
    },
    {
        value: 'admin_master',
        label: 'Admin Master',
        description: 'Full access including account registration',
        badgeClass: 'bg-[#0066ff]/20 text-[#38bdf8]',
    },
];

function getRoleMeta(role: UserRole) {
    return (
        ROLE_OPTIONS.find((item) => item.value === role) ?? {
            value: role,
            label: role,
            description: '',
            badgeClass: 'bg-[#1e1e22] text-[#a1a1aa]',
        }
    );
}

export default function RegisterPage({ users }: RegisterPageProps) {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [pendingDelete, setPendingDelete] =
        useState<RegisteredUserRow | null>(null);
    const [pendingAvatarRemove, setPendingAvatarRemove] =
        useState<RegisteredUserRow | null>(null);

    const { props } = usePage<{ flash?: { success?: string | null } }>();
    const successMessage = props.flash?.success ?? null;

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        role: 'admin_checker' as UserRole,
        password: '',
        password_confirmation: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();

        post('/register', {
            preserveScroll: true,
            onSuccess: () => reset('password', 'password_confirmation'),
        });
    };

    const handleDelete = () => {
        if (!pendingDelete) {
            return;
        }

        const user = pendingDelete;
        setPendingDelete(null);

        router.delete(`/register/${user.id}`, { preserveScroll: true });
    };

    const handleDeleteAvatar = () => {
        if (!pendingAvatarRemove) {
            return;
        }

        const user = pendingAvatarRemove;
        setPendingAvatarRemove(null);

        router.delete(`/register/${user.id}/avatar`, {
            preserveScroll: true,
        });
    };

    return (
        <div className="flex w-full flex-col space-y-8 pb-16">
            <Head title="Register Account" />

            {/* Header */}
            <div className="space-y-1.5 pt-4">
                <h1 className="text-2xl font-bold tracking-tight text-[#fafafa] lg:text-3xl">
                    Account Registration &amp; Role Provisioning
                </h1>
            </div>

            {/* Register Form Card */}
            <div className="relative overflow-hidden rounded-xl border border-white/5 bg-[#121216] p-6 shadow-sm lg:p-7">
                <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[#0066ff]/20 blur-3xl" />

                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5">
                    <div className="flex items-center gap-2.5">
                        <span className="material-symbols-outlined text-[22px] text-[#38bdf8]">
                            person_add
                        </span>
                        <h2 className="text-lg font-semibold text-[#fafafa]">
                            Create New Admin Account
                        </h2>
                    </div>

                    <span className="rounded bg-[#09090b] px-2.5 py-1 font-mono text-[11px] text-[#34d399]">
                        Password hashed automatically
                    </span>
                </div>

                {successMessage && (
                    <div className="mb-5 flex items-center gap-2.5 rounded-lg border border-[#34d399]/30 bg-[#065f46]/25 px-4 py-3 text-xs font-medium text-[#34d399]">
                        <span className="material-symbols-outlined text-[18px]">
                            check_circle
                        </span>
                        <span>{successMessage}</span>
                    </div>
                )}

                <form onSubmit={submit} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {/* Name */}
                        <div>
                            <label className="mb-2 block text-xs font-medium text-[#fafafa]">
                                Full Name
                            </label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) =>
                                    setData('name', e.target.value)
                                }
                                placeholder="Enter full name"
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

                        {/* Email */}
                        <div>
                            <label className="mb-2 block text-xs font-medium text-[#fafafa]">
                                Email Address
                            </label>
                            <input
                                type="email"
                                value={data.email}
                                onChange={(e) =>
                                    setData('email', e.target.value)
                                }
                                placeholder="name@example.com"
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

                    {/* Role */}
                    <div>
                        <label className="mb-2 block text-xs font-medium text-[#fafafa]">
                            Admin Role
                        </label>
                        <div className="relative">
                            <select
                                value={data.role}
                                onChange={(e) =>
                                    setData('role', e.target.value as UserRole)
                                }
                                className="h-11 w-full cursor-pointer appearance-none rounded-lg bg-[#09090b] px-4 pr-10 text-sm text-[#fafafa] transition-colors outline-none focus:bg-[#18181b] focus:ring-1 focus:ring-[#38bdf8]"
                            >
                                {ROLE_OPTIONS.map((option) => (
                                    <option
                                        key={option.value}
                                        value={option.value}
                                    >
                                        {option.label} ({option.value}) —{' '}
                                        {option.description}
                                    </option>
                                ))}
                            </select>
                            <span className="material-symbols-outlined pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-[20px] text-[#a1a1aa]">
                                unfold_more
                            </span>
                        </div>
                        {errors.role && (
                            <p className="mt-1.5 text-xs text-[#ef4444]">
                                {errors.role}
                            </p>
                        )}
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {/* Password */}
                        <div>
                            <label className="mb-2 block text-xs font-medium text-[#fafafa]">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={data.password}
                                    onChange={(e) =>
                                        setData('password', e.target.value)
                                    }
                                    placeholder="Minimum 8 characters"
                                    autoComplete="new-password"
                                    required
                                    className="h-11 w-full rounded-lg bg-[#09090b] px-4 pr-16 text-sm text-[#fafafa] transition-colors outline-none placeholder:text-[#71717a] focus:bg-[#18181b] focus:ring-1 focus:ring-[#38bdf8]"
                                />
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-xs font-medium text-[#38bdf8] hover:text-[#7dd3fc]"
                                >
                                    {showPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                            {errors.password && (
                                <p className="mt-1.5 text-xs text-[#ef4444]">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="mb-2 block text-xs font-medium text-[#fafafa]">
                                Confirm Password
                            </label>
                            <div className="relative">
                                <input
                                    type={
                                        showConfirmPassword
                                            ? 'text'
                                            : 'password'
                                    }
                                    value={data.password_confirmation}
                                    onChange={(e) =>
                                        setData(
                                            'password_confirmation',
                                            e.target.value,
                                        )
                                    }
                                    placeholder="Re-enter password"
                                    autoComplete="new-password"
                                    required
                                    className="h-11 w-full rounded-lg bg-[#09090b] px-4 pr-16 text-sm text-[#fafafa] transition-colors outline-none placeholder:text-[#71717a] focus:bg-[#18181b] focus:ring-1 focus:ring-[#38bdf8]"
                                />
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword(
                                            !showConfirmPassword,
                                        )
                                    }
                                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-xs font-medium text-[#38bdf8] hover:text-[#7dd3fc]"
                                >
                                    {showConfirmPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                            {errors.password_confirmation && (
                                <p className="mt-1.5 text-xs text-[#ef4444]">
                                    {errors.password_confirmation}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="flex justify-end pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#38bdf8] px-6 text-sm font-medium text-[#00113f] shadow-sm transition-all hover:brightness-110 active:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <span className="material-symbols-outlined text-[18px]">
                                person_add
                            </span>
                            <span>
                                {processing
                                    ? 'Creating Account...'
                                    : 'Create Account'}
                            </span>
                        </button>
                    </div>
                </form>
            </div>

            {/* Registered Accounts List */}
            <div className="flex flex-col overflow-hidden rounded-xl border border-white/5 bg-[#121216] shadow-sm">
                <div className="flex items-center justify-between p-6 pb-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-[20px] text-[#38bdf8]">
                                group
                            </span>
                            <h2 className="text-lg font-semibold text-[#fafafa]">
                                Registered Admin Accounts
                            </h2>
                        </div>
                        <p className="mt-0.5 text-xs text-[#a1a1aa]">
                            {users.length} accounts registered in database
                        </p>
                    </div>
                </div>

                <div className="w-full overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                        <thead>
                            <tr className="bg-[#0f0f12] text-[11px] font-semibold tracking-wider text-[#a1a1aa] uppercase">
                                <th className="px-6 py-3">Name</th>
                                <th className="px-6 py-3">Email</th>
                                <th className="px-6 py-3">Role</th>
                                <th className="px-6 py-3 text-right">
                                    Created At
                                </th>
                                <th className="px-6 py-3 text-right">Action</th>
                            </tr>
                        </thead>

                        <tbody className="text-sm">
                            {users.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="px-6 py-8 text-center font-mono text-xs text-[#71717a]"
                                    >
                                        No accounts found.
                                    </td>
                                </tr>
                            ) : (
                                users.map((user) => {
                                    const roleMeta = getRoleMeta(user.role);
                                    const initial =
                                        user.name
                                            .trim()
                                            .split(/\s+/)
                                            .map((w) => w[0])
                                            .join('')
                                            .slice(0, 2)
                                            .toUpperCase() || 'U';

                                    return (
                                        <tr
                                            key={user.id}
                                            className="transition-colors hover:bg-[#18181b]/40"
                                        >
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    {user.avatar ? (
                                                        <img
                                                            src={user.avatar}
                                                            alt={`${user.name} profile photo`}
                                                            className="h-8 w-8 shrink-0 rounded-full border border-white/10 object-cover"
                                                        />
                                                    ) : (
                                                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1e1e22] text-xs font-bold text-[#fafafa]">
                                                            {initial}
                                                        </div>
                                                    )}
                                                    <span className="text-sm font-medium text-[#fafafa]">
                                                        {user.name}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 font-mono text-xs text-[#a1a1aa]">
                                                {user.email}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span
                                                    className={`inline-flex items-center rounded-full px-2.5 py-1 font-mono text-xs font-medium ${roleMeta.badgeClass}`}
                                                >
                                                    {roleMeta.label} (
                                                    {roleMeta.value})
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right font-mono text-xs text-[#71717a]">
                                                {user.createdAtFormatted}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="inline-flex items-center justify-end gap-1">
                                                    {user.avatar &&
                                                        user.role !==
                                                            'admin_master' && (
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    setPendingAvatarRemove(
                                                                        user,
                                                                    )
                                                                }
                                                                className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[11px] text-[#71717a] transition-colors hover:bg-amber-500/10 hover:text-amber-300"
                                                                title="Remove profile photo"
                                                            >
                                                                <span className="material-symbols-outlined text-[15px]">
                                                                    hide_image
                                                                </span>
                                                                Remove Photo
                                                            </button>
                                                        )}
                                                    <button
                                                        type="button"
                                                        disabled={
                                                            !user.canDelete
                                                        }
                                                        onClick={() =>
                                                            setPendingDelete(
                                                                user,
                                                            )
                                                        }
                                                        title={
                                                            user.canDelete
                                                                ? 'Delete account'
                                                                : (user.deleteBlockedReason ??
                                                                  'Account is still in use')
                                                        }
                                                        className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[11px] text-[#71717a] transition-colors hover:bg-red-500/10 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-[#71717a]"
                                                    >
                                                        <span className="material-symbols-outlined text-[15px]">
                                                            {user.canDelete
                                                                ? 'delete'
                                                                : 'lock'}
                                                        </span>
                                                        {user.canDelete
                                                            ? 'Delete'
                                                            : 'In use'}
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <ConfirmDialog
                open={pendingDelete !== null}
                title="Delete administrator account?"
                description={
                    pendingDelete
                        ? `Account ${pendingDelete.email} will be permanently deleted. This action cannot be undone.`
                        : ''
                }
                confirmLabel="Delete Account"
                onConfirm={handleDelete}
                onCancel={() => setPendingDelete(null)}
            />

            <ConfirmDialog
                open={pendingAvatarRemove !== null}
                title="Remove profile photo?"
                description={
                    pendingAvatarRemove
                        ? `The profile photo for ${pendingAvatarRemove.name} will be removed.`
                        : ''
                }
                confirmLabel="Remove Photo"
                onConfirm={handleDeleteAvatar}
                onCancel={() => setPendingAvatarRemove(null)}
            />
        </div>
    );
}
