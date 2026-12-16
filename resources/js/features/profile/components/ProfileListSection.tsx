import type { ScanProfileItem } from '@/features/profile/type/profile';

interface ProfileListSectionProps {
    profiles: ScanProfileItem[];
    onEdit: (profile: ScanProfileItem) => void;
    onDelete: (profile: ScanProfileItem) => void;
}

function Flag({ enabled, label }: { enabled: boolean; label: string }) {
    return (
        <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                enabled
                    ? 'bg-[#065f46]/30 text-[#34d399]'
                    : 'bg-[#1e1e22] text-[#71717a]'
            }`}
        >
            <span className="material-symbols-outlined text-[13px]">
                {enabled ? 'check' : 'remove'}
            </span>
            {label}
        </span>
    );
}

function ProfileListSection({
    profiles,
    onEdit,
    onDelete,
}: ProfileListSectionProps) {
    return (
        <section className="flex flex-col overflow-hidden rounded-xl border border-white/5 bg-[#121216] shadow-sm">
            <div className="p-6 pb-4">
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[20px] text-[#38bdf8]">
                        list_alt
                    </span>
                    <h2 className="text-lg font-semibold text-[#fafafa]">
                        Available Profiles
                    </h2>
                </div>
                <p className="mt-0.5 text-xs text-[#a1a1aa]">
                    {profiles.length} profiles available in the Scan Center
                </p>
            </div>

            <div className="w-full overflow-x-auto">
                <table className="w-full border-collapse text-left">
                    <thead>
                        <tr className="bg-[#0f0f12] text-[11px] font-semibold tracking-wider text-[#a1a1aa] uppercase">
                            <th className="px-6 py-3">Profile</th>
                            <th className="px-6 py-3">ZAP Policy</th>
                            <th className="px-6 py-3">Steps</th>
                            <th className="px-6 py-3">Max Duration</th>
                            <th className="px-6 py-3">Used By</th>
                            <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-white/5 text-sm">
                        {profiles.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={6}
                                    className="px-6 py-8 text-center font-mono text-xs text-[#71717a]"
                                >
                                    No scan profiles yet. Create one above.
                                </td>
                            </tr>
                        ) : (
                            profiles.map((profile) => (
                                <tr
                                    key={profile.id}
                                    className="transition-colors hover:bg-[#18181b]/40"
                                >
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-medium text-[#fafafa]">
                                                {profile.name}
                                            </span>
                                            <span className="text-[11px] text-[#71717a]">
                                                Updated {profile.updatedAtHuman}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="px-6 py-4 font-mono text-xs text-[#a1a1aa]">
                                        {profile.zapScanPolicy}
                                    </td>

                                    <td className="px-6 py-4">
                                        <div className="flex flex-wrap gap-1.5">
                                            <Flag
                                                enabled={profile.spiderEnabled}
                                                label="Spider"
                                            />
                                            <Flag
                                                enabled={
                                                    profile.ajaxSpiderEnabled
                                                }
                                                label="Ajax"
                                            />
                                            <Flag
                                                enabled={
                                                    profile.activeScanEnabled
                                                }
                                                label="Active"
                                            />
                                        </div>
                                    </td>

                                    <td className="px-6 py-4 font-mono text-xs text-[#a1a1aa]">
                                        {profile.maxDurationMinutes} min
                                    </td>

                                    <td className="px-6 py-4 text-xs text-[#a1a1aa]">
                                        {profile.scanJobsCount} scans •{' '}
                                        {profile.targetsCount} targets
                                    </td>

                                    <td className="px-6 py-4 text-right">
                                        <div className="inline-flex items-center justify-end gap-2">
                                            <button
                                                type="button"
                                                onClick={() => onEdit(profile)}
                                                className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[11px] text-[#38bdf8] transition-colors hover:bg-[#38bdf8]/10"
                                            >
                                                <span className="material-symbols-outlined text-[15px]">
                                                    edit
                                                </span>
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                disabled={
                                                    profile.scanJobsCount > 0
                                                }
                                                onClick={() =>
                                                    onDelete(profile)
                                                }
                                                title={
                                                    profile.scanJobsCount > 0
                                                        ? 'Used by scan history, cannot be deleted'
                                                        : 'Delete profile'
                                                }
                                                className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[11px] text-[#71717a] transition-colors hover:bg-red-500/10 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-[#71717a]"
                                            >
                                                <span className="material-symbols-outlined text-[15px]">
                                                    delete
                                                </span>
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

export default ProfileListSection;
