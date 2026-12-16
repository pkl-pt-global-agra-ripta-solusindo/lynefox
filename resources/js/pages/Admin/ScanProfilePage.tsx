import { Head, router, useForm } from '@inertiajs/react';
import { type ReactNode, useState } from 'react';
import LayoutApp from '@/layouts/LayoutApp';
import ProfileFormSection from '@/features/profile/components/ProfileFormSection';
import ProfileHeaderSection from '@/features/profile/components/ProfileHeaderSection';
import ProfileListSection from '@/features/profile/components/ProfileListSection';
import type {
    ScanProfileFormData,
    ScanProfileItem,
    ScanProfilePageProps,
} from '@/features/profile/type/profile';

const EMPTY_FORM: ScanProfileFormData = {
    name: '',
    zap_scan_policy: 'Default Policy',
    spider_enabled: true,
    ajax_spider_enabled: true,
    active_scan_enabled: true,
    max_duration_minutes: 30,
};

export default function ScanProfilePage({ profiles }: ScanProfilePageProps) {
    const [editing, setEditing] = useState<ScanProfileItem | null>(null);
    const { data, setData, post, patch, processing, errors, reset } =
        useForm<ScanProfileFormData>(EMPTY_FORM);

    const handleSubmit = () => {
        if (processing) {
            return;
        }

        const options = {
            preserveScroll: true,
            onSuccess: () => {
                setEditing(null);
                reset();
            },
        };

        if (editing) {
            patch(`/scan-profiles/${editing.id}`, options);
        } else {
            post('/scan-profiles', options);
        }
    };

    const handleEdit = (profile: ScanProfileItem) => {
        setEditing(profile);
        setData({
            name: profile.name,
            zap_scan_policy: profile.zapScanPolicy,
            spider_enabled: profile.spiderEnabled,
            ajax_spider_enabled: profile.ajaxSpiderEnabled,
            active_scan_enabled: profile.activeScanEnabled,
            max_duration_minutes: profile.maxDurationMinutes,
        });
    };

    const handleCancelEdit = () => {
        setEditing(null);
        reset();
    };

    const handleDelete = (profile: ScanProfileItem) => {
        if (
            !window.confirm(
                `Delete scan profile "${profile.name}"? This cannot be undone.`,
            )
        ) {
            return;
        }

        router.delete(`/scan-profiles/${profile.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                if (editing?.id === profile.id) {
                    handleCancelEdit();
                }
            },
        });
    };

    return (
        <div className="flex w-full flex-col gap-6 pb-16">
            <Head title="Scan Profiles" />

            <ProfileHeaderSection profileCount={profiles.length} />

            <ProfileFormSection
                data={data}
                errors={errors}
                processing={processing}
                editing={editing}
                onChange={setData}
                onSubmit={handleSubmit}
                onCancelEdit={handleCancelEdit}
            />

            <ProfileListSection
                profiles={profiles}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />
        </div>
    );
}

ScanProfilePage.layout = (page: ReactNode) => <LayoutApp>{page}</LayoutApp>;
