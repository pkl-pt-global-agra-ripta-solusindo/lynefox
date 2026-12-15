import { Head, router } from '@inertiajs/react';
import { type ReactNode, useState } from 'react';
import LayoutApp from '@/layouts/LayoutApp';

import ManagementHeaderSection from '@/features/management/components/ManagementHeaderSection';
import AddTargetSection from '@/features/management/components/AddTargetSection';
import TargetsListSection from '@/features/management/components/TargetsListSection';

import type {
    FilterTab,
    ManagementPageProps,
} from '@/features/management/type/management';

export default function ManagementPage({
    targets,
    scanProfiles,
    permissions,
}: ManagementPageProps) {
    const [targetInput, setTargetInput] = useState('');
    const [inputError, setInputError] = useState(false);

    const [selectedProfileId, setSelectedProfileId] = useState<string>(
        scanProfiles[0] ? String(scanProfiles[0].id) : '',
    );

    const [activeTab, setActiveTab] = useState<FilterTab>('all');
    const [busyId, setBusyId] = useState<number | null>(null);
    const [submitting, setSubmitting] = useState(false);

    // Tambah target
    const handleAddTarget = () => {
        if (!permissions.canCreateTarget) {
            return;
        }

        const val = targetInput.trim();

        if (!val) {
            setInputError(true);
            setTimeout(() => setInputError(false), 1500);
            return;
        }

        if (submitting) {
            return;
        }

        setSubmitting(true);

        router.post(
            '/targets',
            {
                address: val,
                scan_profile_id: selectedProfileId
                    ? Number(selectedProfileId)
                    : null,
            },
            {
                preserveScroll: true,
                onSuccess: () => setTargetInput(''),
                onFinish: () => setSubmitting(false),
            },
        );
    };

    // Verifikasi target
    const handleTriggerVerify = (id: number) => {
        setBusyId(id);

        router.patch(
            `/targets/${id}/verify`,
            {},
            {
                preserveScroll: true,
                onFinish: () => setBusyId(null),
            },
        );
    };

    // Remove target
    const handleRemove = (id: number) => {
        setBusyId(id);

        router.delete(`/targets/${id}`, {
            preserveScroll: true,
            onFinish: () => setBusyId(null),
        });
    };

    // Hitung jumlah target
    const verifiedCount = targets.filter((t) => t.status === 'verified').length;

    const actionCount = targets.filter((t) => t.status !== 'verified').length;

    // Filter target
    const filteredTargets = targets.filter((t) => {
        if (activeTab === 'verified') {
            return t.status === 'verified';
        }

        if (activeTab === 'action') {
            return t.status !== 'verified';
        }

        return true;
    });

    // Hitung persentase coverage
    const coveragePct =
        targets.length > 0
            ? Math.round((verifiedCount / targets.length) * 100)
            : 0;

    return (
        <div className="flex w-full flex-col space-y-8 pb-16">
            <Head title="Targets" />

            <ManagementHeaderSection targetCount={targets.length} />

            {permissions.canCreateTarget && (
                <AddTargetSection
                    scanProfiles={scanProfiles}
                    targetInput={targetInput}
                    setTargetInput={setTargetInput}
                    inputError={inputError}
                    selectedProfileId={selectedProfileId}
                    setSelectedProfileId={setSelectedProfileId}
                    submitting={submitting}
                    handleAddTarget={handleAddTarget}
                />
            )}

            <TargetsListSection
                targets={targets}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                verifiedCount={verifiedCount}
                actionCount={actionCount}
                filteredTargets={filteredTargets}
                coveragePct={coveragePct}
                busyId={busyId}
                canApproveTarget={permissions.canApproveTarget}
                canStartScan={permissions.canStartScan}
                handleTriggerVerify={handleTriggerVerify}
                handleRemove={handleRemove}
            />
        </div>
    );
}

ManagementPage.layout = (page: ReactNode) => <LayoutApp>{page}</LayoutApp>;
