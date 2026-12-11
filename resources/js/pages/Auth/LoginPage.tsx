import { Head, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { FoxMark } from '@/components/Logo';

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);

    const page = usePage<{ system?: { timezone?: string } }>();
    const timezone = page.props.system?.timezone ?? 'Asia/Jakarta';

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();

        post('/login', {
            onFinish: () => reset('password'),
        });
    };

    const features = [
        {
            icon: 'radar',
            title: 'OWASP ZAP orchestration',
            text: 'Launch and monitor authorized assessments from one console.',
        },
        {
            icon: 'verified_user',
            title: 'Role-based approvals',
            text: 'Checker, approver, and master workflows with clear separation.',
        },
        {
            icon: 'fact_check',
            title: 'Evidence-based remediation',
            text: 'Every fix carries audit-ready proof and SHA-256 fingerprint.',
        },
    ];

    return (
        <>
            <Head title="Login" />

            <div className="grid min-h-screen bg-[#09090b] text-white lg:grid-cols-2">
                {/* Brand panel */}
                <div className="relative hidden overflow-hidden border-r border-white/5 bg-gradient-to-br from-[#0a1020] via-[#09090b] to-[#020617] p-12 lg:flex lg:flex-col lg:justify-between">
                    <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#0066ff]/20 blur-[120px]" />
                    <div className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-[#38bdf8]/10 blur-[120px]" />

                    <div className="relative z-10 flex items-center gap-3">
                        <div className="flex h-11 w-12 items-center justify-center overflow-hidden">
                            <FoxMark className="h-full w-full" />
                        </div>
                        <div>
                            <div className="text-lg font-bold tracking-tight">
                                LyneFox
                            </div>
                            <div className="text-[10px] font-medium tracking-[0.2em] text-[#38bdf8] uppercase">
                                Security Operations
                            </div>
                        </div>
                    </div>

                    <div className="relative z-10 max-w-lg">
                        <span className="inline-flex rounded-full border border-[#0066ff]/25 bg-[#0066ff]/10 px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-[#7dd3fc] uppercase">
                            Internal penetration testing
                        </span>

                        <h1 className="mt-5 text-4xl leading-tight font-bold tracking-tight">
                            Assess, remediate, and prove it — in one
                            controlled workspace.
                        </h1>

                        <p className="mt-4 text-sm leading-relaxed text-[#a1a1aa]">
                            LyneFox connects authorized targets, OWASP ZAP
                            scans, vulnerability reviews, and audit evidence so
                            every finding has a defensible trail.
                        </p>

                        <div className="mt-8 space-y-3">
                            {features.map((feature) => (
                                <div
                                    key={feature.title}
                                    className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3"
                                >
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0066ff]/15 text-[#38bdf8]">
                                        <span className="material-symbols-outlined text-[18px]">
                                            {feature.icon}
                                        </span>
                                    </span>
                                    <div>
                                        <div className="text-xs font-semibold text-[#fafafa]">
                                            {feature.title}
                                        </div>
                                        <div className="mt-0.5 text-[11px] leading-relaxed text-[#71717a]">
                                            {feature.text}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative z-10 flex items-center gap-2 text-[10px] text-[#52525b]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                        <span>{timezone}</span>
                        <span className="mx-2">·</span>
                        <span>Internal use only</span>
                    </div>
                </div>

                {/* Form panel */}
                <div className="relative flex items-center justify-center overflow-hidden px-4 py-10 sm:px-8">
                    <div className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-[#0066ff]/10 blur-[120px] lg:hidden" />

                    <div className="relative z-10 w-full max-w-md">
                        <div className="mb-8 flex flex-col items-center lg:hidden">
                            <div className="mb-4 flex h-16 w-20 items-center justify-center overflow-hidden">
                                <FoxMark className="h-full w-full" />
                            </div>
                            <h1 className="text-2xl font-bold tracking-tight">
                                LyneFox
                            </h1>
                            <p className="mt-1 text-[10px] font-medium tracking-[0.25em] text-[#38bdf8]">
                                SECURITY OPERATIONS
                            </p>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-[#121216] p-7 shadow-2xl sm:p-9">
                            <div className="mb-8">
                                <div className="mb-3 inline-flex rounded-md border border-[#0066ff]/20 bg-[#0066ff]/10 px-3 py-1 text-[10px] font-bold tracking-widest text-[#38bdf8]">
                                    SECURE AUTHENTICATION
                                </div>

                                <h2 className="text-2xl font-bold">
                                    Welcome back
                                </h2>

                                <p className="mt-2 text-sm text-gray-400">
                                    Sign in to your security operations
                                    workspace.
                                </p>
                            </div>

                            <form onSubmit={submit} className="space-y-5">
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-300">
                                        Email address
                                    </label>

                                    <input
                                        type="email"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData('email', e.target.value)
                                        }
                                        placeholder="name@company.com"
                                        autoComplete="username"
                                        required
                                        className="w-full rounded-lg border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white transition outline-none placeholder:text-gray-600 focus:border-[#0066ff] focus:ring-2 focus:ring-[#0066ff]/20"
                                    />

                                    {errors.email && (
                                        <p className="mt-2 text-xs text-red-400">
                                            {errors.email}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <div className="mb-2 flex items-center justify-between">
                                        <label className="text-sm font-medium text-gray-300">
                                            Password
                                        </label>
                                    </div>

                                    <div className="relative">
                                        <input
                                            type={
                                                showPassword
                                                    ? 'text'
                                                    : 'password'
                                            }
                                            value={data.password}
                                            onChange={(e) =>
                                                setData(
                                                    'password',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Enter your password"
                                            autoComplete="current-password"
                                            required
                                            className="w-full rounded-lg border border-white/10 bg-[#09090b] px-4 py-3 pr-16 text-sm text-white transition outline-none placeholder:text-gray-600 focus:border-[#0066ff] focus:ring-2 focus:ring-[#0066ff]/20"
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
                                        <p className="mt-2 text-xs text-red-400">
                                            {errors.password}
                                        </p>
                                    )}
                                </div>

                                <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-400">
                                    <input
                                        type="checkbox"
                                        checked={data.remember}
                                        onChange={(e) =>
                                            setData(
                                                'remember',
                                                e.target.checked,
                                            )
                                        }
                                        className="h-4 w-4 rounded border-gray-600 bg-[#09090b] accent-[#0066ff]"
                                    />
                                    Keep me signed in
                                </label>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="flex w-full items-center justify-center rounded-lg bg-[#0066ff] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1a75ff] disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {processing ? 'Signing in...' : 'Sign in'}
                                </button>
                            </form>

                            <div className="mt-6 flex items-start gap-2 rounded-lg border border-white/5 bg-[#0f0f13] p-3 text-[11px] leading-relaxed text-[#71717a]">
                                <span className="material-symbols-outlined text-[16px] text-[#38bdf8]">
                                    info
                                </span>
                                <span>
                                    Accounts are provisioned by a Master Admin.
                                    Contact your administrator if you need
                                    access.
                                </span>
                            </div>
                        </div>

                        <p className="mt-7 text-center text-xs text-gray-600">
                            © 2026 LyneFox Security Platform. Internal use only.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
