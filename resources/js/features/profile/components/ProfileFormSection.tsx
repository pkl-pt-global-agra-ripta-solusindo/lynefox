import type {
    ScanProfileFormData,
    ScanProfileItem,
} from '@/features/profile/type/profile';

interface ProfileFormSectionProps {
    data: ScanProfileFormData;
    errors: Record<string, string | undefined>;
    processing: boolean;
    editing: ScanProfileItem | null;
    onChange: (next: ScanProfileFormData) => void;
    onSubmit: () => void;
    onCancelEdit: () => void;
}

const inputClass =
    'h-11 w-full rounded-lg bg-[#09090b] px-4 text-sm text-[#fafafa] transition-colors outline-none placeholder:text-[#71717a] focus:bg-[#18181b] focus:ring-1 focus:ring-[#38bdf8]';

function ProfileFormSection({
    data,
    errors,
    processing,
    editing,
    onChange,
    onSubmit,
    onCancelEdit,
}: ProfileFormSectionProps) {
    const set = <K extends keyof ScanProfileFormData>(
        key: K,
        value: ScanProfileFormData[K],
    ) => onChange({ ...data, [key]: value });

    return (
        <section className="flex flex-col gap-5 rounded-xl border border-white/5 bg-[#121216] p-6 shadow-sm lg:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[22px] text-[#38bdf8]">
                        {editing ? 'edit' : 'add_circle'}
                    </span>
                    <h2 className="text-lg font-semibold text-[#fafafa]">
                        {editing
                            ? `Edit ${editing.name}`
                            : 'Create New Scan Profile'}
                    </h2>
                </div>

                {editing && (
                    <span className="rounded bg-[#18181b] px-2 py-0.5 font-mono text-[11px] text-[#a1a1aa]">
                        #{editing.id}
                    </span>
                )}
            </div>

            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    onSubmit();
                }}
                className="space-y-4"
            >
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div>
                        <label className="mb-2 block text-xs font-medium text-[#fafafa]">
                            Profile Name
                        </label>
                        <input
                            type="text"
                            value={data.name}
                            onChange={(e) => set('name', e.target.value)}
                            placeholder="e.g. OWASP Top 10"
                            required
                            className={inputClass}
                        />
                        {errors.name && (
                            <p className="mt-1.5 text-xs text-[#ef4444]">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-2 block text-xs font-medium text-[#fafafa]">
                            ZAP Scan Policy
                        </label>
                        <input
                            type="text"
                            value={data.zap_scan_policy}
                            onChange={(e) =>
                                set('zap_scan_policy', e.target.value)
                            }
                            placeholder="e.g. Default Policy"
                            required
                            className={inputClass}
                        />
                        {errors.zap_scan_policy && (
                            <p className="mt-1.5 text-xs text-[#ef4444]">
                                {errors.zap_scan_policy}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-2 block text-xs font-medium text-[#fafafa]">
                            Max Duration (minutes)
                        </label>
                        <input
                            type="number"
                            min={1}
                            max={1440}
                            value={data.max_duration_minutes}
                            onChange={(e) =>
                                set(
                                    'max_duration_minutes',
                                    Number(e.target.value),
                                )
                            }
                            required
                            className={inputClass}
                        />
                        {errors.max_duration_minutes && (
                            <p className="mt-1.5 text-xs text-[#ef4444]">
                                {errors.max_duration_minutes}
                            </p>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    <label className="flex cursor-pointer items-start gap-3 rounded-lg bg-[#0f0f12] p-4">
                        <input
                            type="checkbox"
                            checked={data.spider_enabled}
                            onChange={(e) =>
                                set('spider_enabled', e.target.checked)
                            }
                            className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#38bdf8]"
                        />
                        <span className="flex flex-col">
                            <span className="text-sm font-medium text-[#fafafa]">
                                Spider / crawl
                            </span>
                            <span className="text-xs text-[#a1a1aa]">
                                Discover pages and links before testing.
                            </span>
                        </span>
                    </label>

                    <label className="flex cursor-pointer items-start gap-3 rounded-lg bg-[#0f0f12] p-4">
                        <input
                            type="checkbox"
                            checked={data.ajax_spider_enabled}
                            onChange={(e) =>
                                set('ajax_spider_enabled', e.target.checked)
                            }
                            className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#38bdf8]"
                        />
                        <span className="flex flex-col">
                            <span className="text-sm font-medium text-[#fafafa]">
                                Ajax spider
                            </span>
                            <span className="text-xs text-[#a1a1aa]">
                                Crawl JavaScript-heavy pages.
                            </span>
                        </span>
                    </label>

                    <label className="flex cursor-pointer items-start gap-3 rounded-lg bg-[#0f0f12] p-4">
                        <input
                            type="checkbox"
                            checked={data.active_scan_enabled}
                            onChange={(e) =>
                                set('active_scan_enabled', e.target.checked)
                            }
                            className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#38bdf8]"
                        />
                        <span className="flex flex-col">
                            <span className="text-sm font-medium text-[#fafafa]">
                                Active scan
                            </span>
                            <span className="text-xs text-[#a1a1aa]">
                                Send attack payloads to find vulnerabilities.
                            </span>
                        </span>
                    </label>
                </div>

                {errors.spider_enabled && (
                    <p className="text-xs text-[#ef4444]">
                        {errors.spider_enabled}
                    </p>
                )}

                <div className="flex flex-col items-stretch justify-end gap-2 pt-2 sm:flex-row sm:items-center">
                    {editing && (
                        <button
                            type="button"
                            onClick={onCancelEdit}
                            className="flex h-11 cursor-pointer items-center justify-center rounded-lg bg-[#18181b] px-5 text-sm font-medium text-[#a1a1aa] transition-colors hover:bg-[#1e1e22] hover:text-[#fafafa]"
                        >
                            Cancel
                        </button>
                    )}

                    <button
                        type="submit"
                        disabled={processing}
                        className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#38bdf8] px-6 text-sm font-medium text-[#00113f] shadow-sm transition-all hover:brightness-110 active:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <span className="material-symbols-outlined text-[18px]">
                            {editing ? 'save' : 'add_circle'}
                        </span>
                        <span>
                            {processing
                                ? 'Saving...'
                                : editing
                                  ? 'Save Changes'
                                  : 'Create Profile'}
                        </span>
                    </button>
                </div>
            </form>
        </section>
    );
}

export default ProfileFormSection;
