const LOGO_SRC = '/favicon.svg';

export function FoxMark({ className = 'h-5 w-5' }: { className?: string }) {
    return (
        <img
            src={LOGO_SRC}
            alt="LyneFox"
            className={`object-contain ${className}`}
        />
    );
}

export default function Logo({
    compact = false,
    tagline = true,
    className = '',
}: {
    compact?: boolean;
    tagline?: boolean;
    className?: string;
}) {
    return (
        <div className={`flex items-center gap-3 ${className}`}>
            <div className="flex h-9 w-10 items-center justify-center overflow-hidden">
                <FoxMark className="h-full w-full" />
            </div>

            {!compact && (
                <div className="flex flex-col">
                    <span className="text-base leading-none font-bold tracking-tight text-[#fafafa]">
                        LyneFox
                    </span>
                    {tagline && (
                        <span className="mt-1 text-[10px] font-medium tracking-[0.16em] text-[#38bdf8] uppercase">
                            Security Operations
                        </span>
                    )}
                </div>
            )}
        </div>
    );
}
