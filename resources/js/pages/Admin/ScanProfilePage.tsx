import { Head, router, useForm } from '@inertiajs/react';
import { type ReactNode, useState } from 'react';
import ConfirmDialog from '@/components/ConfirmDialog';
import LayoutApp from '@/layouts/LayoutApp';
import ProfileFormSection from '@/features/vulnerability/profile/components/ProfileFormSection';
import ProfileHeaderSection from '@/features/vulnerability/profile/components/ProfileHeaderSection';
import ProfileListSection from '@/features/vulnerability/profile/components/ProfileListSection';
import type {
    ScanProfileFormData,
    ScanProfileItem,
    ScanProfilePageProps,
} from '@/features/vulnerability/profile/type/profile';

const EMPTY_FORM: ScanProfileFormData = {
    name: '',
    spider_enabled: true,
    ajax_spider_enabled: true,
    active_scan_enabled: true,
    max_duration_minutes: 30,
};

export default function ScanProfilePage({ profiles }: ScanProfilePageProps) {
    const [editing, setEditing] = useState<ScanProfileItem | null>(null);
    const [pendingDelete, setPendingDelete] = useState<ScanProfileItem | null>(
        null,
    );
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
            patch(`/vulnerability/scan-profiles/${editing.id}`, options);
        } else {
            post('/vulnerability/scan-profiles', options);
        }
    };

    const handleEdit = (profile: ScanProfileItem) => {
        setEditing(profile);
        setData({
            name: profile.name,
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

    const handleDelete = () => {
        if (!pendingDelete) {
            return;
        }

        const profile = pendingDelete;
        setPendingDelete(null);

        router.delete(`/vulnerability/scan-profiles/${profile.id}`, {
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
                onDelete={setPendingDelete}
            />

            <ConfirmDialog
                open={pendingDelete !== null}
                title="Delete scan profile?"
                description={
                    pendingDelete
                        ? `Scan profile "${pendingDelete.name}" will be permanently deleted. This action cannot be undone.`
                        : ''
                }
                confirmLabel="Delete Profile"
                onConfirm={handleDelete}
                onCancel={() => setPendingDelete(null)}
            />
        </div>
    );
}

ScanProfilePage.layout = (page: ReactNode) => <LayoutApp>{page}</LayoutApp>;
