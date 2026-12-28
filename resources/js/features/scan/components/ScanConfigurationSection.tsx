import { ScanConfigurationSectionProps } from '../type/scan';

function ScanConfigurationSection({
    targets,
    scanProfiles,
    selectedTargetId,
    selectedProfileId,
    submitting,
    scanStartedNotice,
    malwareSubmitting,
    malwareStartedNotice,
    preferredScanType,
    onTargetChange,
    onProfileChange,
    onStartScan,
    onStartMalwareScan,
}: ScanConfigurationSectionProps) {
    const selectedTarget = targets.find(
        (target) => String(target.id) === selectedTargetId,
    );
    const selectedTargetVerified = selectedTarget?.isVerified === true;
    const busy = submitting || malwareSubmitting;
    const startDisabled =
        busy ||
        !selectedTargetId ||
        !selectedProfileId ||
        !selectedTargetVerified;

    return (
        <section className="flex h-full flex-col gap-7 rounded-xl border border-white/5 bg-[#121216] p-6 shadow-sm">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                    <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#18181b] text-[#38bdf8]">
                        <span className="material-symbols-outlined text-[18px]">
                            tune
                        </span>
                    </div>
                    <h2 className="text-base font-semibold tracking-tight text-[#fafafa]">
                        New Scan Configuration
                    </h2>
                </div>
                <span className="font-mono text-[11px] text-[#a1a1aa]/80 uppercase">
                    {scanProfiles.length} Profiles Loaded
                </span>
            </div>

            {/* Step 1: target */}
            <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#a1a1aa] uppercase">
                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#1e1e22] text-[10px] font-bold text-[#38bdf8]">
                            1
                        </span>
                        Target Internal Asset
                    </label>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#18181b] px-2 py-0.5 text-[11px] font-medium text-[#a1a1aa]">
                        <span className="material-symbols-outlined text-[13px]">
                            verified_user
                        </span>
                        Safe Mode Active
                    </span>
                </div>

                <div className="relative">
                    <select
                        value={selectedTargetId}
                        onChange={(e) => onTargetChange(e.target.value)}
                        className="w-full cursor-pointer appearance-none rounded-lg bg-[#0f0f12] px-3.5 py-3 pr-10 font-mono text-xs text-[#fafafa] shadow-inner transition-colors focus:ring-2 focus:ring-[#38bdf8] focus:outline-none"
                    >
                        {targets.length === 0 ? (
                            <option value="">
                                No targets registered in database
                            </option>
                        ) : (
                            targets.map((target) => (
                                <option
                                    key={target.id}
                                    value={String(target.id)}
                                >
                                    {target.targetUrl} ({target.name} •{' '}
                                    {target.environment.toUpperCase()}
                                    {target.isVerified
                                        ? ' • Verified'
                                        : ' • Unverified'}
                                    )
                                </option>
                            ))
                        )}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[#a1a1aa]">
                        <span className="material-symbols-outlined text-[18px]">
                            keyboard_arrow_down
                        </span>
                    </div>
                </div>
            </div>

            {/* Step 2: profile */}
            <div className="flex flex-col gap-3">
                <label className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#a1a1aa] uppercase">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#1e1e22] text-[10px] font-bold text-[#38bdf8]">
                        2
                    </span>
                    Choose Scan Profile
                </label>
                {scanProfiles.length === 0 ? (
                    <div className="rounded-lg bg-[#0f0f12] p-4 font-mono text-xs text-[#71717a]">
                        No scan profiles found in database.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                        {scanProfiles.map((profile) => {
                            const active =
                                String(profile.id) === selectedProfileId;

                            return (
                                <button
                                    key={profile.id}
                                    type="button"
                                    onClick={() =>
                                        onProfileChange(String(profile.id))
                                    }
                                    className={`group relative flex cursor-pointer flex-col justify-between gap-4 overflow-hidden rounded-lg p-4 text-left shadow-sm transition-all ${
                                        active
                                            ? 'bg-[#18181b] ring-1 ring-[#38bdf8]/40'
                                            : 'bg-[#0f0f12] hover:bg-[#18181b]'
                                    }`}
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-semibold text-[#fafafa]">
                                                {profile.name}
                                            </span>
                                            <span className="text-[11px] text-[#71717a]">
                                                {[
                                                    profile.spiderEnabled &&
                                                        'Spider',
                                                    profile.ajaxSpiderEnabled &&
                                                        'Ajax',
                                                    profile.activeScanEnabled &&
                                                        'Active',
                                                ]
                                                    .filter(Boolean)
                                                    .join(' • ')}
                                            </span>
                                        </div>
                                        <div
                                            className={`flex h-5 w-5 items-center justify-center rounded-full ${
                                                active
                                                    ? 'bg-[#38bdf8] text-[#00113f]'
                                                    : 'bg-[#1e1e22] text-transparent group-hover:text-[#a1a1aa]/40'
                                            }`}
                                        >
                                            <span className="material-symbols-outlined text-[14px]">
                                                check
                                            </span>
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* CTA */}
            <div className="mt-auto flex flex-col items-center justify-between gap-4 pt-2 sm:flex-row">
                <div className="flex items-center gap-2 text-xs text-[#a1a1aa]">
                    <span className="material-symbols-outlined text-[16px] text-[#71717a]">
                        verified_user
                    </span>
                    <span>
                        {!selectedTargetVerified
                            ? 'Target must be approved by an admin approver before scanning.'
                            : scanStartedNotice
                              ? 'Scan job started and synced to database.'
                              : malwareStartedNotice
                                ? 'Malware detection job started.'
                                : preferredScanType === 'malware'
                                  ? 'Malware Detection selected. Choose a profile and start the scan.'
                                  : 'Policy check passed. No production lockups detected.'}
                    </span>
                </div>
                <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                    <button
                        type="button"
                        disabled={startDisabled}
                        onClick={onStartScan}
                        className="flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#38bdf8] px-5 py-3 text-xs font-semibold tracking-wide text-[#00113f] shadow-md transition-all hover:bg-[#38bdf8]/90 disabled:opacity-60"
                    >
                        <span className="material-symbols-outlined text-[18px]">
                            {scanStartedNotice
                                ? 'check_circle'
                                : 'rocket_launch'}
                        </span>
                        <span>
                            {submitting
                                ? 'Starting...'
                                : !selectedTargetVerified
                                  ? 'Awaiting Approval'
                                  : scanStartedNotice
                                    ? 'Started'
                                    : 'Vulnerability'}
                        </span>
                    </button>

                    <button
                        type="button"
                        disabled={startDisabled}
                        onClick={onStartMalwareScan}
                        className="flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#c084fc] px-5 py-3 text-xs font-semibold tracking-wide text-[#2e1065] shadow-md transition-all hover:bg-[#c084fc]/90 disabled:opacity-60"
                    >
                        <span className="material-symbols-outlined text-[18px]">
                            {malwareStartedNotice
                                ? 'check_circle'
                                : 'coronavirus'}
                        </span>
                        <span>
                            {malwareSubmitting
                                ? 'Starting...'
                                : malwareStartedNotice
                                  ? 'Started'
                                  : 'Malware Detection'}
                        </span>
                    </button>
                </div>
            </div>
        </section>
    );
}

export default ScanConfigurationSection;
