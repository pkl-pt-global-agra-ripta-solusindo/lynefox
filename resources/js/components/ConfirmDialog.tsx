import { useEffect, useId } from 'react';

interface ConfirmDialogProps {
    open: boolean;
    title: string;
    description: string;
    confirmLabel?: string;
    onConfirm: () => void;
    onCancel: () => void;
}

export default function ConfirmDialog({
    open,
    title,
    description,
    confirmLabel = 'Confirm',
    onConfirm,
    onCancel,
}: ConfirmDialogProps) {
    const titleId = useId();
    const descriptionId = useId();

    useEffect(() => {
        if (!open) {
            return;
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onCancel();
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [open, onCancel]);

    if (!open) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onCancel();
                }
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                aria-describedby={descriptionId}
                className="w-full max-w-md rounded-2xl border border-white/10 bg-[#121216] p-6 shadow-2xl"
            >
                <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-[#fca5a5]">
                        <span className="material-symbols-outlined text-[22px]">
                            warning
                        </span>
                    </div>
                    <div className="min-w-0">
                        <h3
                            id={titleId}
                            className="text-base font-semibold text-[#fafafa]"
                        >
                            {title}
                        </h3>
                        <p
                            id={descriptionId}
                            className="mt-1.5 text-sm leading-relaxed text-[#a1a1aa]"
                        >
                            {description}
                        </p>
                    </div>
                </div>

                <div className="mt-6 flex justify-end gap-2">
                    <button
                        type="button"
                        autoFocus
                        onClick={onCancel}
                        className="h-10 cursor-pointer rounded-lg border border-white/10 px-4 text-sm font-medium text-[#a1a1aa] transition-colors hover:bg-[#1e1e24] hover:text-[#fafafa]"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        className="h-10 cursor-pointer rounded-lg bg-red-500 px-4 text-sm font-semibold text-white transition-colors hover:bg-red-400"
                    >
                        {confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
}
