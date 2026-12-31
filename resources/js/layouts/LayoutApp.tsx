import { type ReactNode, useEffect, useMemo, useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import Logo from '@/components/Logo';
import { checkVersionAPI } from '@/service/zapService';

type UserRole = 'admin_checker' | 'admin_approver' | 'admin_master';

type Theme = 'light' | 'dark';

interface AuthUser {
    id: number;
    name: string;
    email: string;
    role?: UserRole;
    avatar?: string | null;
}

interface InboxNotification {
    id: number;
    type: string;
    title: string;
    message: string;
    link: string | null;
    isRead: boolean;
    createdAt: string | null;
    createdAtHuman: string;
}

interface SystemInfo {
    appName: string;
    appUrl: string;
    version: string;
    timezone: string;
    zapConfigured: boolean;
    zapEndpoint: string | null;
    scope: {
        total: number;
        verified: number;
        coverage: number;
    };
}

interface SharedProps {
    auth?: { user?: AuthUser | null };
    notifications?: InboxNotification[];
    unreadNotifications?: number;
    system?: SystemInfo;
    flash?: { success?: string | null; error?: string | null };
}

interface LayoutAppProps {
    children: ReactNode;
    title?: string;
}

interface NavItem {
    label: string;
    href: string;
    icon: string;
    roles?: UserRole[];
}

type WorkspaceMode = 'vulnerability' | 'malware';

const MODE_NAV_ITEMS: Record<WorkspaceMode, NavItem[]> = {
    vulnerability: [
        {
            label: 'Dashboard',
            href: '/vulnerability/dashboard',
            icon: 'dashboard',
        },
        { label: 'Targets', href: '/vulnerability/targets', icon: 'hub' },
        {
            label: 'Scan Center',
            href: '/vulnerability/scan',
            icon: 'radar',
            roles: ['admin_master', 'admin_checker'],
        },
        {
            label: 'Vulnerabilities',
            href: '/vulnerability/findings',
            icon: 'bug_report',
        },
        {
            label: 'Reports',
            href: '/vulnerability/reports',
            icon: 'description',
        },
        {
            label: 'Scan Profiles',
            href: '/vulnerability/scan-profiles',
            icon: 'tune',
            roles: ['admin_master'],
        },
    ],
    malware: [
        {
            label: 'Dashboard',
            href: '/malware/dashboard',
            icon: 'dashboard',
        },
        { label: 'Targets', href: '/malware/targets', icon: 'hub' },
        {
            label: 'Scan Center',
            href: '/malware/scan',
            icon: 'radar',
            roles: ['admin_master', 'admin_checker'],
        },
        {
            label: 'Malwares',
            href: '/malware/findings',
            icon: 'coronavirus',
        },
        {
            label: 'Reports',
            href: '/malware/reports',
            icon: 'description',
        },
        {
            label: 'Scan Profiles',
            href: '/malware/scan-profiles',
            icon: 'tune',
            roles: ['admin_master'],
        },
    ],
};

const SHARED_NAV_ITEMS: NavItem[] = [
    {
        label: 'Accounts',
        href: '/register',
        icon: 'manage_accounts',
        roles: ['admin_master'],
    },
    { label: 'Profile', href: '/profile', icon: 'account_circle' },
];

const MODE_OPTIONS: { value: WorkspaceMode; label: string; icon: string }[] = [
    { value: 'vulnerability', label: 'Vulnerability', icon: 'bug_report' },
    { value: 'malware', label: 'Malware', icon: 'coronavirus' },
];

const MODE_PAGE_META: Record<string, { title: string; subtitle: string }> = {
    '/vulnerability/dashboard': {
        title: 'Security Overview',
        subtitle: 'Live posture of every authorized target and finding.',
    },
    '/vulnerability/targets': {
        title: 'Target Management',
        subtitle: 'Register, validate, and scope internal assets.',
    },
    '/vulnerability/scan': {
        title: 'Scan Center',
        subtitle: 'Run OWASP ZAP assessments and monitor progress.',
    },
    '/vulnerability/findings': {
        title: 'Vulnerability & Remediation',
        subtitle: 'Review findings and verify evidence-based fixes.',
    },
    '/vulnerability/reports': {
        title: 'Executive Reporting',
        subtitle: 'Remediation performance and audit-ready summaries.',
    },
    '/vulnerability/scan-profiles': {
        title: 'Scan Profiles',
        subtitle: 'Create and tune reusable ZAP scan configurations.',
    },
    '/malware/dashboard': {
        title: 'Malware Overview',
        subtitle: 'Detection posture and malware findings trend.',
    },
    '/malware/targets': {
        title: 'Malware Targets',
        subtitle: 'Register GitHub repositories or ZIP archives for scanning.',
    },
    '/malware/scan': {
        title: 'Malware Detection',
        subtitle:
            'Scan a GitHub repository or ZIP archive with ClamAV or YARA.',
    },
    '/malware/findings': {
        title: 'Malware Findings',
        subtitle: 'Review matched files, rules, and detection evidence.',
    },
    '/malware/reports': {
        title: 'Malware Reporting',
        subtitle: 'Detection summaries and audit-ready reports.',
    },
    '/malware/scan-profiles': {
        title: 'Malware Scan Profiles',
        subtitle: 'Create and tune reusable ClamAV and YARA configurations.',
    },
};

const PAGE_META: Record<string, { title: string; subtitle: string }> = {
    ...MODE_PAGE_META,
    '/register': {
        title: 'Account Provisioning',
        subtitle: 'Administrator-driven account and role management.',
    },
    '/profile': {
        title: 'My Profile',
        subtitle: 'Manage your account details and profile photo.',
    },
};

const modeFromPath = (path: string): WorkspaceMode | null => {
    if (path === '/malware' || path.startsWith('/malware/')) {
        return 'malware';
    }

    if (path === '/vulnerability' || path.startsWith('/vulnerability/')) {
        return 'vulnerability';
    }

    return null;
};

const ROLE_LABEL: Record<UserRole, string> = {
    admin_master: 'Master Admin',
    admin_approver: 'Approver',
    admin_checker: 'Checker',
};

function roleTone(role?: UserRole): string {
    switch (role) {
        case 'admin_master':
            return 'bg-[#0066ff]/15 text-[#7dd3fc] border-[#0066ff]/30';
        case 'admin_approver':
            return 'bg-amber-400/10 text-amber-300 border-amber-400/25';
        default:
            return 'bg-[#34d399]/10 text-[#34d399] border-[#34d399]/25';
    }
}

export default function LayoutApp({ children, title }: LayoutAppProps) {
    const page = usePage();
    const props = page.props as SharedProps;

    const pathname = page.url.split('?')[0] ?? '/';

    const authUser = props.auth?.user ?? null;
    const notifications = props.notifications ?? [];
    const unreadCount = props.unreadNotifications ?? 0;
    const system: SystemInfo = props.system ?? {
        appName: 'LyneFox',
        appUrl: '',
        version: '1.0.0',
        timezone: 'Asia/Jakarta',
        zapConfigured: false,
        zapEndpoint: null,
        scope: { total: 0, verified: 0, coverage: 0 },
    };

    const userName = authUser?.name ?? 'User';
    const userEmail = authUser?.email ?? '';
    const userRole = authUser?.role;

    const userInitial =
        userName
            .trim()
            .split(/\s+/)
            .map((word) => word[0])
            .join('')
            .slice(0, 2)
            .toUpperCase() || 'U';

    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const [notificationsOpen, setNotificationsOpen] = useState(false);
    const [settingsOpen, setSettingsOpen] = useState(false);
    const [dismissedFlash, setDismissedFlash] = useState(false);
    const [theme, setTheme] = useState<Theme>(() =>
        typeof document !== 'undefined' &&
        document.documentElement.classList.contains('light')
            ? 'light'
            : 'dark',
    );
    const [zapReachable, setZapReachable] = useState<boolean | null>(null);
    const [mode, setMode] = useState<WorkspaceMode>(() => {
        const fromPath = modeFromPath(pathname);

        if (fromPath) {
            return fromPath;
        }

        if (typeof window !== 'undefined') {
            try {
                const stored = window.localStorage.getItem('lynefox-mode');

                if (stored === 'malware' || stored === 'vulnerability') {
                    return stored;
                }
            } catch {
                // Fall through to the default mode when storage is blocked.
            }
        }

        return 'vulnerability';
    });

    useEffect(() => {
        const fromPath = modeFromPath(pathname);

        if (fromPath) {
            setMode(fromPath);
        }
    }, [pathname]);

    useEffect(() => {
        try {
            localStorage.setItem('lynefox-mode', mode);
        } catch {
            // Mode still applies for this session when storage is blocked.
        }
    }, [mode]);

    useEffect(() => {
        if (!system.zapConfigured || mode === 'malware') {
            setZapReachable(false);

            return;
        }

        let cancelled = false;
        let timer: ReturnType<typeof setTimeout> | undefined;

        const check = async () => {
            try {
                const response = await checkVersionAPI();

                if (!cancelled) {
                    setZapReachable(response.data?.success === true);
                }
            } catch {
                if (!cancelled) {
                    setZapReachable(false);
                }
            } finally {
                if (!cancelled) {
                    timer = setTimeout(check, 5000);
                }
            }
        };

        void check();

        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, [system.zapConfigured, mode]);

    useEffect(() => {
        const root = document.documentElement;

        root.classList.toggle('light', theme === 'light');
        root.classList.toggle('dark', theme === 'dark');

        try {
            localStorage.setItem('lynefox-theme', theme);
        } catch {
            // Theme still applies for this session when storage is blocked.
        }
    }, [theme]);

    useEffect(() => {
        setDismissedFlash(false);
    }, [props.flash?.success, props.flash?.error]);

    const meta = useMemo(() => {
        return (
            PAGE_META[pathname] ?? {
                title: 'LyneFox',
                subtitle: 'Internal penetration testing workspace.',
            }
        );
    }, [pathname]);

    const showFlash =
        !dismissedFlash && (props.flash?.success || props.flash?.error);

    const navItems = useMemo(
        () => [...MODE_NAV_ITEMS[mode], ...SHARED_NAV_ITEMS],
        [mode],
    );

    const isNavActive = (item: NavItem): boolean =>
        pathname === item.href || pathname.startsWith(`${item.href}/`);

    const handleModeChange = (nextMode: WorkspaceMode) => {
        if (nextMode === mode) {
            return;
        }

        setMode(nextMode);
        setMobileSidebarOpen(false);

        const currentMode = modeFromPath(pathname);

        if (!currentMode) {
            router.visit(`/${nextMode}/dashboard`);

            return;
        }

        const suffix = pathname.replace(/^\/(vulnerability|malware)/, '');
        const search =
            typeof window !== 'undefined' ? window.location.search : '';

        router.visit(`/${nextMode}${suffix}${search}`);
    };

    const scope =
        mode === 'malware'
            ? { total: 4, verified: 3, coverage: 75 }
            : system.scope;

    const handleNotificationClick = (notification: InboxNotification) => {
        const finish = () => {
            setNotificationsOpen(false);

            if (notification.link) {
                router.visit(notification.link);
            }
        };

        if (notification.isRead) {
            finish();

            return;
        }

        router.post(
            `/notifications/${notification.id}/read`,
            {},
            { preserveScroll: true, onSuccess: finish },
        );
    };

    const markAllRead = () => {
        router.post('/notifications/read-all', {}, { preserveScroll: true });
    };

    const clearInbox = () => {
        router.delete('/notifications', { preserveScroll: true });
    };

    return (
        <div className="dark min-h-screen bg-[#09090b] text-[#fafafa] antialiased">
            <Head title={title} />

            {mobileSidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
                    onClick={() => setMobileSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed top-0 left-0 z-50 flex h-full w-64 flex-col justify-between border-r border-white/5 bg-[#0c0c10] transition-transform duration-200 print:hidden ${
                    mobileSidebarOpen
                        ? 'translate-x-0'
                        : '-translate-x-full lg:translate-x-0'
                }`}
            >
                <div className="flex flex-col">
                    <div className="flex h-16 items-center justify-between border-b border-white/5 px-5">
                        <Link
                            href={`/${mode}/dashboard`}
                            onClick={() => setMobileSidebarOpen(false)}
                        >
                            <Logo />
                        </Link>

                        <button
                            type="button"
                            onClick={() => setMobileSidebarOpen(false)}
                            className="rounded-lg p-1 text-[#a1a1aa] hover:bg-[#18181b] hover:text-[#fafafa] lg:hidden"
                            aria-label="Close sidebar"
                        >
                            <span className="material-symbols-outlined text-[18px]">
                                close
                            </span>
                        </button>
                    </div>

                    <div className="mt-5 px-3">
                        <p className="mb-2 px-3 text-[10px] font-semibold tracking-[0.18em] text-[#52525b] uppercase">
                            Mode
                        </p>
                        <div className="flex items-center gap-1 rounded-lg border border-white/5 bg-[#09090b] p-1">
                            {MODE_OPTIONS.map((option) => (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() =>
                                        handleModeChange(option.value)
                                    }
                                    aria-pressed={mode === option.value}
                                    className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-[11px] font-medium transition-colors ${
                                        mode === option.value
                                            ? 'bg-[#38bdf8] text-[#00113f]'
                                            : 'text-[#a1a1aa] hover:text-[#fafafa]'
                                    }`}
                                >
                                    <span className="material-symbols-outlined text-[15px]">
                                        {option.icon}
                                    </span>
                                    <span>{option.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <nav className="mt-4 flex flex-col gap-1 px-3">
                        <p className="mb-2 px-3 text-[10px] font-semibold tracking-[0.18em] text-[#52525b] uppercase">
                            Workspace
                        </p>

                        {navItems
                            .filter(
                                (item) =>
                                    !item.roles ||
                                    (userRole !== undefined &&
                                        item.roles.includes(userRole)),
                            )
                            .map((item) => {
                                const active = isNavActive(item);

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() =>
                                            setMobileSidebarOpen(false)
                                        }
                                        aria-current={
                                            active ? 'page' : undefined
                                        }
                                        className={`group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                                            active
                                                ? 'bg-[#38bdf8]/10 font-semibold text-[#7dd3fc]'
                                                : 'text-[#a1a1aa] hover:bg-[#141419] hover:text-[#fafafa]'
                                        }`}
                                    >
                                        {active && (
                                            <span className="absolute top-1/2 left-0 h-5 w-0.5 -translate-y-1/2 rounded-full bg-[#38bdf8]" />
                                        )}

                                        <span
                                            className={`material-symbols-outlined text-[20px] ${
                                                active
                                                    ? 'text-[#38bdf8]'
                                                    : 'text-[#71717a] group-hover:text-[#a1a1aa]'
                                            }`}
                                        >
                                            {item.icon}
                                        </span>

                                        <span>{item.label}</span>
                                    </Link>
                                );
                            })}

                        <button
                            type="button"
                            onClick={() => {
                                setSettingsOpen(true);
                                setMobileSidebarOpen(false);
                            }}
                            className="group flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-[#a1a1aa] transition-colors hover:bg-[#141419] hover:text-[#fafafa]"
                        >
                            <span className="material-symbols-outlined text-[20px] text-[#71717a] group-hover:text-[#a1a1aa]">
                                settings
                            </span>
                            <span>Settings</span>
                        </button>
                    </nav>
                </div>

                {/* Live scope summary */}
                <div className="m-3 rounded-xl border border-white/5 bg-[#121216] p-4">
                    <div className="mb-2 flex items-center justify-between">
                        <span className="text-[10px] font-semibold tracking-[0.16em] text-[#a1a1aa] uppercase">
                            {mode === 'malware'
                                ? 'Source Scope'
                                : 'Target Scope'}
                        </span>
                        <span
                            className={`text-[11px] font-semibold ${
                                scope.coverage >= 80
                                    ? 'text-[#34d399]'
                                    : 'text-amber-300'
                            }`}
                        >
                            {scope.coverage}%
                        </span>
                    </div>

                    <div className="mb-2 h-1.5 w-full overflow-hidden rounded-full bg-[#1e1e24]">
                        <div
                            className="h-full rounded-full bg-gradient-to-r from-[#0066ff] to-[#38bdf8] transition-all"
                            style={{ width: `${scope.coverage}%` }}
                        />
                    </div>

                    <p className="text-[11px] text-[#71717a]">
                        {scope.verified} of {scope.total}{' '}
                        {mode === 'malware' ? 'sources' : 'assets'} validated
                    </p>

                    <div className="mt-3 flex items-center gap-1.5 border-t border-white/5 pt-3 text-[10px] text-[#52525b]">
                        <span className="material-symbols-outlined text-[14px]">
                            schedule
                        </span>
                        <span>{system.timezone}</span>
                        <span className="ml-auto font-mono">
                            v{system.version}
                        </span>
                    </div>
                </div>
            </aside>

            {/* Main area */}
            <div className="lg:pl-64 print:pl-0">
                <header className="fixed top-0 right-0 left-0 z-40 flex h-16 items-center justify-between border-b border-white/5 bg-[#09090b]/85 px-4 backdrop-blur-xl lg:left-64 lg:px-8 print:hidden">
                    <div className="flex min-w-0 items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setMobileSidebarOpen(true)}
                            className="rounded-lg p-1.5 text-[#a1a1aa] hover:bg-[#121215] hover:text-[#fafafa] lg:hidden"
                            aria-label="Open sidebar"
                        >
                            <span className="material-symbols-outlined text-[20px]">
                                menu
                            </span>
                        </button>

                        <div className="min-w-0">
                            <h2 className="truncate text-sm font-semibold text-[#fafafa]">
                                {meta.title}
                            </h2>
                            <p className="hidden truncate text-[11px] text-[#71717a] sm:block">
                                {meta.subtitle}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-4">
                        {/* Live environment state */}
                        <div className="hidden items-center gap-2 rounded-lg border border-white/5 bg-[#121216] px-3 py-1.5 md:flex">
                            {mode === 'malware' ? (
                                <>
                                    <span className="material-symbols-outlined text-[15px] text-[#c084fc]">
                                        coronavirus
                                    </span>
                                    <span className="text-[10px] font-medium tracking-wide text-[#a1a1aa] uppercase">
                                        Malware Engine · Preview
                                    </span>
                                </>
                            ) : (
                                <>
                                    <span
                                        className={`material-symbols-outlined text-[15px] ${
                                            zapReachable
                                                ? 'text-[#34d399]'
                                                : system.zapConfigured
                                                  ? 'text-[#ef4444]'
                                                  : 'text-amber-400'
                                        }`}
                                    >
                                        {zapReachable
                                            ? 'check_circle'
                                            : system.zapConfigured
                                              ? 'cancel'
                                              : 'error'}
                                    </span>
                                    <span className="text-[10px] font-medium tracking-wide text-[#a1a1aa] uppercase">
                                        ZAP{' '}
                                        {!system.zapConfigured
                                            ? 'not configured'
                                            : zapReachable === null
                                              ? 'checking'
                                              : zapReachable
                                                ? 'connected'
                                                : 'not connected'}
                                    </span>
                                </>
                            )}
                        </div>

                        {/* Notifications */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() =>
                                    setNotificationsOpen((value) => !value)
                                }
                                className="relative cursor-pointer rounded-lg p-2 text-[#a1a1aa] transition-colors hover:bg-[#121215] hover:text-[#fafafa]"
                                aria-label="Notifications"
                            >
                                <span className="material-symbols-outlined text-[20px]">
                                    notifications
                                </span>

                                {unreadCount > 0 && (
                                    <span className="absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#ef4444] px-1 text-[9px] font-bold text-white">
                                        {unreadCount > 9 ? '9+' : unreadCount}
                                    </span>
                                )}
                            </button>

                            {notificationsOpen && (
                                <>
                                    <div
                                        className="fixed inset-0 z-40"
                                        onClick={() =>
                                            setNotificationsOpen(false)
                                        }
                                    />

                                    <div className="absolute top-full right-0 z-50 mt-2 w-[22rem] overflow-hidden rounded-xl border border-white/10 bg-[#121216] shadow-2xl">
                                        <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
                                            <div>
                                                <div className="text-xs font-semibold text-[#fafafa]">
                                                    Notification Center
                                                </div>
                                                <div className="text-[10px] text-[#71717a]">
                                                    {unreadCount} unread
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={markAllRead}
                                                    className="cursor-pointer text-[10px] font-medium text-[#38bdf8] hover:text-[#7dd3fc]"
                                                >
                                                    Mark all read
                                                </button>
                                                {notifications.length > 0 && (
                                                    <button
                                                        type="button"
                                                        onClick={clearInbox}
                                                        className="cursor-pointer text-[10px] text-[#71717a] hover:text-[#ef4444]"
                                                    >
                                                        Clear
                                                    </button>
                                                )}
                                            </div>
                                        </div>

                                        <div className="max-h-80 overflow-y-auto">
                                            {notifications.length === 0 ? (
                                                <div className="px-4 py-8 text-center text-xs text-[#71717a]">
                                                    No notifications yet. Real
                                                    system activity will appear
                                                    here.
                                                </div>
                                            ) : (
                                                notifications.map((item) => (
                                                    <button
                                                        key={item.id}
                                                        type="button"
                                                        onClick={() =>
                                                            handleNotificationClick(
                                                                item,
                                                            )
                                                        }
                                                        className={`flex w-full cursor-pointer items-start gap-3 border-b border-white/5 px-4 py-3 text-left transition-colors last:border-0 hover:bg-[#18181b] ${
                                                            item.isRead
                                                                ? 'opacity-70'
                                                                : ''
                                                        }`}
                                                    >
                                                        <span
                                                            className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                                                                item.isRead
                                                                    ? 'bg-[#1e1e24] text-[#71717a]'
                                                                    : 'bg-[#0066ff]/15 text-[#38bdf8]'
                                                            }`}
                                                        >
                                                            <span className="material-symbols-outlined text-[15px]">
                                                                {item.type.startsWith(
                                                                    'scan',
                                                                )
                                                                    ? 'radar'
                                                                    : item.type.startsWith(
                                                                            'remediation',
                                                                        )
                                                                      ? 'verified_user'
                                                                      : item.type.startsWith(
                                                                              'account',
                                                                          )
                                                                        ? 'person_add'
                                                                        : 'hub'}
                                                            </span>
                                                        </span>

                                                        <span className="min-w-0 flex-1">
                                                            <span className="flex items-center gap-2">
                                                                <span className="truncate text-xs font-semibold text-[#fafafa]">
                                                                    {item.title}
                                                                </span>
                                                                {!item.isRead && (
                                                                    <span className="shrink-0 font-mono text-[9px] font-bold tracking-wide text-[#38bdf8] uppercase">
                                                                        new
                                                                    </span>
                                                                )}
                                                            </span>
                                                            <span className="mt-0.5 line-clamp-2 block text-[11px] leading-snug text-[#a1a1aa]">
                                                                {item.message}
                                                            </span>
                                                            <span className="mt-1 block text-[10px] text-[#52525b]">
                                                                {
                                                                    item.createdAtHuman
                                                                }
                                                            </span>
                                                        </span>
                                                    </button>
                                                ))
                                            )}
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                        {/* User */}
                        <div className="flex items-center gap-3 border-l border-white/10 pl-3 sm:pl-4">
                            <Link
                                href="/profile"
                                className="flex items-center gap-3"
                                title="My profile"
                            >
                                <div className="hidden text-right sm:block">
                                    <div className="text-xs leading-tight font-semibold text-[#fafafa]">
                                        {userName}
                                    </div>
                                    <div className="mt-1 text-[10px] leading-tight text-[#71717a]">
                                        {userEmail}
                                    </div>
                                </div>

                                {authUser?.avatar ? (
                                    <img
                                        src={authUser.avatar}
                                        alt={`${userName} profile photo`}
                                        className="h-9 w-9 rounded-full border border-white/10 object-cover"
                                    />
                                ) : (
                                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#0066ff] to-[#38bdf8] text-xs font-bold text-white">
                                        {userInitial}
                                    </div>
                                )}
                            </Link>

                            <button
                                type="button"
                                onClick={() => router.post('/logout')}
                                className="rounded-lg p-2 text-[#71717a] transition hover:bg-red-500/10 hover:text-red-400"
                                title="Logout"
                                aria-label="Logout"
                            >
                                <span className="material-symbols-outlined text-[20px]">
                                    logout
                                </span>
                            </button>
                        </div>
                    </div>
                </header>

                {/* Settings drawer */}
                {settingsOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
                        <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#121216] p-6 shadow-2xl">
                            <div className="mb-5 flex items-start justify-between">
                                <div>
                                    <h3 className="text-base font-semibold text-[#fafafa]">
                                        Platform Settings
                                    </h3>
                                    <p className="mt-0.5 text-xs text-[#71717a]">
                                        Appearance and read-only runtime
                                        configuration for this deployment.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setSettingsOpen(false)}
                                    className="cursor-pointer rounded-lg p-1 text-[#a1a1aa] hover:bg-[#1e1e24] hover:text-[#fafafa]"
                                >
                                    <span className="material-symbols-outlined text-[18px]">
                                        close
                                    </span>
                                </button>
                            </div>

                            <div className="mb-3 flex items-center justify-between rounded-lg bg-[#09090b] p-3">
                                <div className="flex flex-col">
                                    <span className="text-xs text-[#a1a1aa]">
                                        Theme
                                    </span>
                                    <span className="text-[10px] text-[#71717a]">
                                        Saved for this browser.
                                    </span>
                                </div>

                                <div className="flex items-center gap-1 rounded-md bg-[#121216] p-1 text-xs">
                                    {(
                                        [
                                            {
                                                value: 'light',
                                                label: 'Light',
                                                icon: 'light_mode',
                                            },
                                            {
                                                value: 'dark',
                                                label: 'Dark',
                                                icon: 'dark_mode',
                                            },
                                        ] as const
                                    ).map((option) => (
                                        <button
                                            key={option.value}
                                            type="button"
                                            onClick={() =>
                                                setTheme(option.value)
                                            }
                                            aria-pressed={
                                                theme === option.value
                                            }
                                            className={`flex cursor-pointer items-center gap-1.5 rounded px-2.5 py-1.5 font-medium transition-colors ${
                                                theme === option.value
                                                    ? 'bg-[#38bdf8] text-[#00113f]'
                                                    : 'text-[#a1a1aa] hover:text-[#fafafa]'
                                            }`}
                                        >
                                            <span className="material-symbols-outlined text-[15px]">
                                                {option.icon}
                                            </span>
                                            {option.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-3 text-xs">
                                <div className="flex items-center justify-between rounded-lg bg-[#09090b] p-3">
                                    <span className="text-[#a1a1aa]">
                                        Signed in as
                                    </span>
                                    <span className="text-right font-medium text-[#fafafa]">
                                        {userName}
                                        <span
                                            className={`ml-2 inline-flex rounded-full border px-2 py-0.5 text-[10px] font-semibold ${roleTone(userRole)}`}
                                        >
                                            {userRole
                                                ? ROLE_LABEL[userRole]
                                                : 'User'}
                                        </span>
                                    </span>
                                </div>

                                <div className="flex items-center justify-between rounded-lg bg-[#09090b] p-3">
                                    <span className="text-[#a1a1aa]">
                                        Application URL
                                    </span>
                                    <span className="max-w-[55%] truncate font-mono text-[#38bdf8]">
                                        {system.appUrl || 'auto-detected'}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between rounded-lg bg-[#09090b] p-3">
                                    <span className="text-[#a1a1aa]">
                                        ZAP endpoint
                                    </span>
                                    <span
                                        className={`max-w-[55%] truncate font-mono ${
                                            system.zapConfigured
                                                ? 'text-[#38bdf8]'
                                                : 'text-amber-300'
                                        }`}
                                    >
                                        {system.zapEndpoint ?? 'not configured'}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between rounded-lg bg-[#09090b] p-3">
                                    <span className="text-[#a1a1aa]">
                                        Version
                                    </span>
                                    <span className="font-mono text-[#fafafa]">
                                        {system.appName} v{system.version}
                                    </span>
                                </div>
                            </div>

                            <p className="mt-4 rounded-lg border border-white/5 bg-[#0f0f13] p-3 text-[11px] leading-relaxed text-[#71717a]">
                                The application URL is detected from the current
                                request, so the same build works on localhost, a
                                LAN IP, or a domain without source changes. ZAP,
                                timezone, and database values remain in the
                                server <code>.env</code>.
                            </p>
                        </div>
                    </div>
                )}

                <main className="min-h-screen w-full bg-[#09090b] px-4 pt-20 pb-10 lg:px-8 print:px-0 print:pt-0">
                    {showFlash && (
                        <div
                            className={`mb-4 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs font-medium ${
                                props.flash?.error
                                    ? 'border-[#ef4444]/30 bg-[#3b1111]/40 text-[#fca5a5]'
                                    : 'border-[#34d399]/30 bg-[#065f46]/25 text-[#34d399]'
                            }`}
                        >
                            <span className="material-symbols-outlined text-[18px]">
                                {props.flash?.error ? 'error' : 'check_circle'}
                            </span>
                            <span className="flex-1">
                                {props.flash?.error ?? props.flash?.success}
                            </span>
                            <button
                                type="button"
                                onClick={() => setDismissedFlash(true)}
                                className="cursor-pointer opacity-70 hover:opacity-100"
                            >
                                <span className="material-symbols-outlined text-[16px]">
                                    close
                                </span>
                            </button>
                        </div>
                    )}

                    {children}
                </main>
            </div>
        </div>
    );
}
