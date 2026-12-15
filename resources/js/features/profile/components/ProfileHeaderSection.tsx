interface ProfileHeaderSectionProps {
    profileCount: number;
}

export default function ProfileHeaderSection({
    profileCount,
}: ProfileHeaderSectionProps) {
    return (
        <div className="flex flex-wrap items-end justify-between gap-3 pt-4">
            <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[22px] text-[#38bdf8]">
                        tune
                    </span>
                    <h1 className="text-2xl font-bold tracking-tight text-[#fafafa] lg:text-3xl">
                        Scan Profiles
                    </h1>
                </div>
                <p className="text-sm text-[#a1a1aa]">
                    Reusable scan configurations for the Scan Center. Each
                    profile decides how OWASP ZAP crawls and tests a target.
                </p>
            </div>

            <span className="rounded bg-[#121216] px-2.5 py-1 font-mono text-[11px] text-[#a1a1aa]">
                {profileCount} profiles
            </span>
        </div>
    );
}
