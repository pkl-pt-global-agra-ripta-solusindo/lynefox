import { Link } from '@inertiajs/react';
import { RecentScanItem, RecentScansSectionProps } from '../type/scan';

function getScanIcon(scan: RecentScanItem): string {
    const totalFindings =
        scan.summaryCritical +
        scan.summaryHigh +
        scan.summaryMedium +
        scan.summaryLow;

    if (scan.summaryCritical > 0) return 'crisis_alert';
    if (scan.summaryHigh > 0) return 'warning';
    if (totalFindings > 0) return 'info';

    return 'check_circle';
}

function RecentScansSection({ recentScans }: RecentScansSectionProps) {
    return (
        <section className="flex flex-col gap-2">
            <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#71717a]">
                        history
                    </span>
                    <h3 className="text-sm font-semibold text-[#fafafa]">
                        Recent Completed Scans
                    </h3>
                </div>
                <Link
                    href="/vulnerability"
                    className="text-xs font-medium text-[#a1a1aa] transition-colors hover:text-[#fafafa]"
                >
                    View History
                </Link>
            </div>

            {recentScans.length === 0 ? (
                <p className="px-1 py-3 text-xs text-[#71717a]">
                    No completed scan jobs found.
                </p>
            ) : (
                <div className="flex flex-col divide-y divide-white/5">
                    {recentScans.map((scan) => {
                        const totalFindings =
                            scan.summaryCritical +
                            scan.summaryHigh +
                            scan.summaryMedium +
                            scan.summaryLow;

                        return (
                            <div
                                key={scan.id}
                                className="flex flex-wrap items-center justify-between gap-3 px-1 py-3 transition-colors hover:bg-white/[0.02]"
                            >
                                <div className="flex min-w-0 items-center gap-3">
                                    <span className="material-symbols-outlined text-[18px] text-[#71717a]">
                                        {getScanIcon(scan)}
                                    </span>
                                    <div className="flex min-w-0 flex-col">
                                        <span className="truncate text-xs font-semibold text-[#fafafa]">
                                            {scan.targetName}
                                        </span>
                                        <span className="text-[11px] text-[#71717a]">
                                            {scan.profileName} •{' '}
                                            {scan.finishedAtHuman}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    {totalFindings === 0 ? (
                                        <span className="text-[11px] text-[#a1a1aa]">
                                            No findings
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-2 text-[11px] text-[#a1a1aa]">
                                            {scan.summaryCritical > 0 && (
                                                <span>
                                                    {scan.summaryCritical}{' '}
                                                    Critical
                                                </span>
                                            )}
                                            <span>{scan.summaryHigh} High</span>
                                            <span>
                                                {scan.summaryMedium} Med
                                            </span>
                                            <span>{scan.summaryLow} Low</span>
                                        </span>
                                    )}

                                    <Link
                                        href={`/vulnerability?target_id=${scan.targetId}&scan_job_id=${scan.id}`}
                                        className="text-xs font-medium text-[#a1a1aa] transition-colors hover:text-[#fafafa]"
                                    >
                                        View
                                    </Link>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </section>
    );
}

export default RecentScansSection;
