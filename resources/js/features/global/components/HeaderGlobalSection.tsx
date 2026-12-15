function HeaderGlobalSection() {
    return (
        <div>
            <div className="mb-1 flex items-center gap-2">
                {/* <span className="inline-flex items-center rounded bg-[#0066ff]/30 px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#38bdf8] uppercase">
                    Live Threat Posture
                </span>
                <span className="font-mono text-xs text-[#71717a]">
                    {lastSyncedText
                        ? `SEC-ENG // SYNCED ${lastSyncedText}`
                        : "SEC-ENG // LIVE DATABASE"}
                </span> */}
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-[#fafafa] lg:text-3xl">
                Executive Security Dashboard
            </h1>

        </div>
    );
}

export default HeaderGlobalSection;
