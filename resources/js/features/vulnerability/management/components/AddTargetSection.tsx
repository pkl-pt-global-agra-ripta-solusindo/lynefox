import type { Dispatch, SetStateAction } from 'react';

interface AddTargetSectionProps {
    targetInput: string;
    setTargetInput: Dispatch<SetStateAction<string>>;
    inputError: boolean;
    submitting: boolean;
    handleAddTarget: () => void;
}

export default function AddTargetSection({
    targetInput,
    setTargetInput,
    inputError,
    submitting,
    handleAddTarget,
}: AddTargetSectionProps) {
    return (
        <div className="relative overflow-hidden rounded-xl border border-white/5 bg-[#121216] p-6 shadow-sm lg:p-7">
            <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[#38bdf8]/5 blur-3xl" />

            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5">
                <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[22px] text-[#38bdf8]">
                        add_moderator
                    </span>
                    <h2 className="text-lg font-semibold text-[#fafafa]">
                        Add New Target
                    </h2>
                </div>
                <span className="rounded bg-[#09090b] px-2.5 py-1 font-mono text-[11px] text-[#71717a]">
                    Subnet restriction: 10.0.0.0/8, 172.16.0.0/12,
                    192.168.0.0/16
                </span>
            </div>

            <form
                className="space-y-4"
                onSubmit={(e) => {
                    e.preventDefault();
                    handleAddTarget();
                }}
            >
                <div>
                    <label className="mb-2 block text-xs font-medium text-[#fafafa]">
                        Internal URL or API Address
                    </label>
                    <div className="relative">
                        <span className="material-symbols-outlined absolute top-1/2 left-3.5 -translate-y-1/2 text-[18px] text-[#a1a1aa]">
                            dns
                        </span>
                        <input
                            type="text"
                            value={targetInput}
                            onChange={(e) => setTargetInput(e.target.value)}
                            placeholder="e.g., https://internal-api.local or 10.0.0.15"
                            className={`h-11 w-full rounded-lg bg-[#09090b] pr-4 pl-11 font-mono text-sm text-[#fafafa] transition-colors outline-none placeholder:text-[#71717a] focus:bg-[#18181b] ${
                                inputError ? 'ring-2 ring-[#ef4444]' : ''
                            }`}
                        />
                    </div>
                </div>

                <div className="pt-1">
                    <button
                        type="submit"
                        disabled={submitting}
                        className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#38bdf8] text-sm font-medium text-[#00113f] shadow-sm transition-all hover:brightness-110 active:brightness-95 disabled:opacity-60"
                    >
                        <span className="material-symbols-outlined text-[18px]">
                            add_circle
                        </span>
                        <span>
                            {submitting ? 'Registering...' : 'Register Target'}
                        </span>
                    </button>
                </div>
            </form>
        </div>
    );
}
