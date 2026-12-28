import { Head, router, usePage } from '@inertiajs/react';
import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import LayoutApp from '@/layouts/LayoutApp';
import useZap from '@/hooks/useZap';
import ActiveScanSection from '@/features/scan/components/ActiveScanSection';
import OwaspAlertsSection from '@/features/scan/components/OwaspAlertsSection';
import RecentScansSection from '@/features/scan/components/RecentScansSection';
import ScanConfigurationSection from '@/features/scan/components/ScanConfigurationSection';
import { ScanPageProps } from '@/features/scan/type/scan';

export default function ScanPage({
    targets,
    scanProfiles,
    activeScan,
    recentScans,
}: ScanPageProps) {
    const { url } = usePage();
    const params = new URLSearchParams(url.split('?')[1] ?? '');
    const requestedTargetId = params.get('target_id');
    const requestedProfileId = params.get('scan_profile_id');
    const preferredScanType: 'vulnerability' | 'malware' =
        params.get('scan_type') === 'malware' ? 'malware' : 'vulnerability';

    const [selectedTargetId, setSelectedTargetId] = useState<string>(() => {
        if (
            requestedTargetId !== null &&
            targets.some((target) => String(target.id) === requestedTargetId)
        ) {
            return requestedTargetId;
        }

        const firstTarget =
            targets.find((target) => target.isVerified) ?? targets[0];

        return firstTarget ? String(firstTarget.id) : '';
    });
    const [selectedProfileId, setSelectedProfileId] = useState<string>(() => {
        if (
            requestedProfileId !== null &&
            scanProfiles.some(
                (profile) => String(profile.id) === requestedProfileId,
            )
        ) {
            return requestedProfileId;
        }

        return scanProfiles[0] ? String(scanProfiles[0].id) : '';
    });
    const [submitting, setSubmitting] = useState(false);
    const [scanStartedNotice, setScanStartedNotice] = useState(false);
    const [malwareSubmitting, setMalwareSubmitting] = useState(false);
    const [malwareStartedNotice, setMalwareStartedNotice] = useState(false);
    const [updatingStatus, setUpdatingStatus] = useState(false);
    const [scanError, setScanError] = useState<string | null>(null);
    const [completedScanId, setCompletedScanId] = useState<number | null>(null);
    const trackedScanIdRef = useRef<number | null>(activeScan?.id ?? null);
    const awaitingFastCompleteRef = useRef(false);
    const { addTask } = useZap();

    const activeScanId = activeScan?.id;
    const activeScanStatus = activeScan?.status;

    // Remember the active scan ID so we can show its 100% Completed card once finished.
    useEffect(() => {
        if (activeScanId !== undefined) {
            trackedScanIdRef.current = activeScanId;
            awaitingFastCompleteRef.current = false;
            setCompletedScanId(null);
            return;
        }

        if (trackedScanIdRef.current !== null) {
            const finishedId = trackedScanIdRef.current;
            trackedScanIdRef.current = null;
            if (recentScans.some((scan) => scan.id === finishedId)) {
                setCompletedScanId(finishedId);
            }
        } else if (awaitingFastCompleteRef.current && recentScans[0]) {
            awaitingFastCompleteRef.current = false;
            setCompletedScanId(recentScans[0].id);
        }
    }, [activeScanId, recentScans]);

    const completedScan = useMemo(() => {
        if (activeScan || completedScanId === null) {
            return null;
        }

        return recentScans.find((scan) => scan.id === completedScanId) ?? null;
    }, [activeScan, completedScanId, recentScans]);

    // Poll progress while a scan is active; the server syncs it from ZAP and stores in DB.
    useEffect(() => {
        if (activeScanId === undefined || activeScanStatus === 'paused') {
            return;
        }

        const timer = window.setInterval(() => {
            router.reload({ only: ['activeScan', 'recentScans'] });
        }, 2500);

        return () => window.clearInterval(timer);
    }, [activeScanId, activeScanStatus]);

    const handleStartScan = async () => {
        const target = targets.find(
            (item) => String(item.id) === selectedTargetId,
        );

        const profile = scanProfiles.find(
            (item) => String(item.id) === selectedProfileId,
        );

        if (
            !target ||
            !target.isVerified ||
            !profile ||
            submitting ||
            malwareSubmitting
        ) {
            return;
        }

        setSubmitting(true);
        setScanError(null);
        setCompletedScanId(null);

        const response = await addTask(target.targetUrl, {
            spider: profile.spiderEnabled,
            ajaxSpider: profile.ajaxSpiderEnabled,
            activeScan: profile.activeScanEnabled,
        });
        const spiderScanId = response?.data?.spider?.scan;
        const ascanScanId = response?.data?.active_scan?.scan;
        const ajaxStarted = response?.data?.ajax_spider !== undefined;
        const hasLiveStage =
            (spiderScanId !== undefined && spiderScanId !== null) ||
            (ascanScanId !== undefined && ascanScanId !== null) ||
            ajaxStarted;

        if (!response?.success || !hasLiveStage) {
            setScanError(
                response?.message ??
                    'Unable to start the ZAP scan. Make sure OWASP ZAP is running.',
            );
            setSubmitting(false);
            return;
        }

        awaitingFastCompleteRef.current = true;

        router.post(
            '/scan-jobs',
            {
                target_id: target.id,
                scan_profile_id: Number(selectedProfileId),
                spider_scan_id:
                    spiderScanId !== undefined && spiderScanId !== null
                        ? String(spiderScanId)
                        : null,
                ascan_scan_id:
                    ascanScanId !== undefined && ascanScanId !== null
                        ? String(ascanScanId)
                        : null,
                ajax_spider_enabled: ajaxStarted,
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setScanStartedNotice(true);
                    setTimeout(() => setScanStartedNotice(false), 2500);
                },
                onError: () => {
                    awaitingFastCompleteRef.current = false;
                    setScanError('Failed to save scan job to database.');
                },
                onFinish: () => setSubmitting(false),
            },
        );
    };

    const handleStartMalwareScan = () => {
        const target = targets.find(
            (item) => String(item.id) === selectedTargetId,
        );

        const profile = scanProfiles.find(
            (item) => String(item.id) === selectedProfileId,
        );

        if (
            !target ||
            !target.isVerified ||
            !profile ||
            malwareSubmitting ||
            submitting
        ) {
            return;
        }

        setScanError(null);
        setMalwareSubmitting(true);

        // shortcut: malware scanning is simulated on the client until a malware scanner backend exists.
        window.setTimeout(() => {
            setMalwareSubmitting(false);
            setMalwareStartedNotice(true);
            window.setTimeout(() => setMalwareStartedNotice(false), 2500);
        }, 600);
    };

    const handleUpdateStatus = (nextStatus: string) => {
        if (!activeScan || updatingStatus) {
            return;
        }

        setUpdatingStatus(true);
        router.patch(
            `/scan-jobs/${activeScan.id}/status`,
            { status: nextStatus },
            {
                preserveScroll: true,
                onFinish: () => setUpdatingStatus(false),
            },
        );
    };

    return (
        <div className="flex w-full flex-col pb-16">
            <Head title="Scan Center" />

            <div className="space-y-1.5 pt-4 pb-6">
                <div className="flex items-center gap-2">
                    <h1 className="text-2xl font-bold tracking-tight text-[#fafafa] lg:text-3xl">
                        Scan Center
                    </h1>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                    <ScanConfigurationSection
                        targets={targets}
                        scanProfiles={scanProfiles}
                        selectedTargetId={selectedTargetId}
                        selectedProfileId={selectedProfileId}
                        submitting={submitting}
                        scanStartedNotice={scanStartedNotice}
                        malwareSubmitting={malwareSubmitting}
                        malwareStartedNotice={malwareStartedNotice}
                        preferredScanType={preferredScanType}
                        onTargetChange={setSelectedTargetId}
                        onProfileChange={setSelectedProfileId}
                        onStartScan={handleStartScan}
                        onStartMalwareScan={handleStartMalwareScan}
                    />
                </div>

                <div className="lg:col-span-5">
                    <ActiveScanSection
                        activeScan={activeScan}
                        completedScan={completedScan}
                        updatingStatus={updatingStatus}
                        onUpdateStatus={handleUpdateStatus}
                        onDismissCompleted={() => setCompletedScanId(null)}
                    />
                </div>
            </div>

            <div className="mt-6 flex flex-col gap-6">
                <OwaspAlertsSection result={null} error={scanError} />

                <RecentScansSection recentScans={recentScans} />
            </div>
        </div>
    );
}

ScanPage.layout = (page: ReactNode) => <LayoutApp>{page}</LayoutApp>;
