import { FoxMark } from '@/components/Logo';

export type ScanStageState =
    | 'done'
    | 'active'
    | 'queued'
    | 'paused'
    | 'stopped';

export interface ScanStageFlowProps {
    progress: number;
    status?: string;
    completed?: boolean;
}

interface StageDefinition {
    key: string;
    index: string;
    label: string;
    description: string;
    icon: string;
    start: number;
    end: number;
}

/**
 * The ZAP job only exposes a single overall percentage, so the pipeline maps
 * that number onto the crawl -> render -> attack -> synthesis arc. The cards
 * are visual stages, not independently reported counters.
 */
const STAGES: StageDefinition[] = [
    {
        key: 'recon',
        index: '01',
        label: 'Reconnaissance',
        description: 'Spider maps reachable endpoints',
        icon: 'travel_explore',
        start: 0,
        end: 30,
    },
    {
        key: 'surface',
        index: '02',
        label: 'Surface Mapping',
        description: 'AJAX spider renders dynamic views',
        icon: 'account_tree',
        start: 30,
        end: 50,
    },
    {
        key: 'assault',
        index: '03',
        label: 'Active Assault',
        description: 'Attack modules probe every input',
        icon: 'my_location',
        start: 50,
        end: 90,
    },
    {
        key: 'synthesis',
        index: '04',
        label: 'Intelligence Synthesis',
        description: 'Evidence scored into findings',
        icon: 'psychology',
        start: 90,
        end: 100,
    },
];

interface StageStyle {
    box: string;
    rail: string;
    icon: string;
    title: string;
    pill: string;
    watermark: string;
    accent: string;
}

const STAGE_STYLES: Record<ScanStageState, StageStyle> = {
    done: {
        box: 'border-[#38bdf8]/15 bg-[#0f0f12]',
        rail: 'border-[#38bdf8]/25 bg-[#38bdf8]/10 text-[#38bdf8]',
        icon: 'text-[#38bdf8]',
        title: 'text-[#fafafa]',
        pill: 'bg-[#38bdf8]/10 text-[#38bdf8]',
        watermark: 'opacity-30',
        accent: 'bg-gradient-to-r from-[#38bdf8]/60 to-[#38bdf8]/0',
    },
    active: {
        box: 'animate-[lf-stage-glow_2.6s_ease-in-out_infinite] border-[#38bdf8]/40 bg-[#18181b] motion-reduce:animate-none',
        rail: 'border-transparent bg-[#38bdf8] text-[#00113f]',
        icon: 'text-[#00113f]',
        title: 'text-[#fafafa]',
        pill: 'bg-[#38bdf8]/15 text-[#38bdf8]',
        watermark:
            'animate-[lf-fox-breathe_3.4s_ease-in-out_infinite] opacity-40 motion-reduce:animate-none',
        accent: 'bg-gradient-to-r from-[#38bdf8] to-[#38bdf8]/0',
    },
    queued: {
        box: 'border-white/5 bg-[#0f0f12]',
        rail: 'border-white/5 bg-[#18181b] text-[#52525b]',
        icon: 'text-[#52525b]',
        title: 'text-[#a1a1aa]',
        pill: 'bg-[#18181b] text-[#71717a]',
        watermark: 'opacity-12',
        accent: 'bg-transparent',
    },
    paused: {
        box: 'border-amber-400/30 bg-[#18181b]',
        rail: 'border-amber-400/25 bg-amber-400/10 text-amber-400',
        icon: 'text-amber-400',
        title: 'text-[#fafafa]',
        pill: 'bg-amber-400/10 text-amber-400',
        watermark: 'opacity-30',
        accent: 'bg-gradient-to-r from-amber-400/60 to-amber-400/0',
    },
    stopped: {
        box: 'border-[#ef4444]/30 bg-[#18181b]',
        rail: 'border-[#ef4444]/25 bg-[#ef4444]/10 text-[#ef4444]',
        icon: 'text-[#ef4444]',
        title: 'text-[#fafafa]',
        pill: 'bg-[#ef4444]/10 text-[#ef4444]',
        watermark: 'opacity-30',
        accent: 'bg-gradient-to-r from-[#ef4444]/60 to-[#ef4444]/0',
    },
};

const STATE_LABEL: Record<ScanStageState, string> = {
    done: 'Done',
    active: 'Scanning',
    queued: 'Queued',
    paused: 'Paused',
    stopped: 'Halted',
};

function resolveStageState(
    stage: StageDefinition,
    progress: number,
    status: string,
    completed: boolean,
): ScanStageState {
    if (completed) {
        return 'done';
    }

    if (status === 'queued') {
        return 'queued';
    }

    if (progress >= stage.end) {
        return 'done';
    }

    const isCurrent = progress >= stage.start && progress < stage.end;

    if (isCurrent) {
        if (status === 'paused') return 'paused';
        if (status === 'stopped') return 'stopped';
        return 'active';
    }

    if (status === 'stopped' && progress > stage.start) {
        return 'stopped';
    }

    return 'queued';
}

function stageIcon(state: ScanStageState, stage: StageDefinition): string {
    if (state === 'done') return 'check';
    if (state === 'paused') return 'pause';
    if (state === 'stopped') return 'stop';
    return stage.icon;
}

function StageConnector({ state }: { state: ScanStageState }) {
    const isDone = state === 'done';
    const isActive = state === 'active';

    return (
        <div className="relative ml-[21px] h-2 w-px overflow-hidden bg-[#18181b]">
            {(isDone || isActive) && (
                <span
                    className={`absolute inset-0 ${
                        isDone
                            ? 'bg-[#38bdf8]/50'
                            : 'bg-gradient-to-b from-[#38bdf8]/70 to-[#38bdf8]/10'
                    }`}
                />
            )}
            {isActive && (
                <span className="absolute top-0 left-1/2 h-2 w-2 animate-[lf-connector-flow_1.4s_ease-in-out_infinite] rounded-full bg-[#38bdf8] shadow-[0_0_8px_2px_rgba(56,189,248,0.7)] motion-reduce:animate-none" />
            )}
        </div>
    );
}

export default function ScanStageFlow({
    progress,
    status = 'running',
    completed = false,
}: ScanStageFlowProps) {
    const clamped = Math.max(0, Math.min(100, Math.round(progress)));

    return (
        <div className="flex flex-col">
            {STAGES.map((stage, index) => {
                const state = resolveStageState(
                    stage,
                    clamped,
                    status,
                    completed,
                );
                const styles = STAGE_STYLES[state];

                return (
                    <div
                        key={stage.key}
                        className="animate-[lf-stage-in_0.5s_ease-out_both] motion-reduce:animate-none"
                        style={{ animationDelay: `${index * 70}ms` }}
                    >
                        <div
                            title={stage.description}
                            className={`relative flex items-center gap-2.5 overflow-hidden rounded-lg border px-2.5 py-2 transition-colors duration-500 ${styles.box}`}
                        >
                            {state === 'active' && (
                                <span className="pointer-events-none absolute inset-x-0 -top-8 h-8 animate-[lf-scan-sweep_2.6s_ease-in-out_infinite] bg-gradient-to-b from-transparent via-[#38bdf8]/10 to-transparent motion-reduce:hidden" />
                            )}

                            {/* Stage rail */}
                            <div
                                className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${styles.rail}`}
                            >
                                <span
                                    className={`material-symbols-outlined text-[14px] ${styles.icon} ${
                                        state === 'active'
                                            ? 'animate-pulse'
                                            : ''
                                    }`}
                                >
                                    {stageIcon(state, stage)}
                                </span>
                            </div>

                            {/* Stage copy */}
                            <div className="relative z-10 flex min-w-0 flex-1 items-center gap-2">
                                <span className="shrink-0 font-mono text-[9px] tracking-widest text-[#52525b]">
                                    {stage.index}
                                </span>
                                <span
                                    className={`truncate text-[12px] font-semibold tracking-tight ${styles.title}`}
                                >
                                    {stage.label}
                                </span>
                            </div>

                            {/* State pill */}
                            <div
                                className={`relative z-10 flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-semibold tracking-wider uppercase ${styles.pill}`}
                            >
                                {state === 'active' && (
                                    <span className="h-1 w-1 animate-pulse rounded-full bg-current" />
                                )}
                                <span>{STATE_LABEL[state]}</span>
                            </div>

                            {/* Fox brand mark, intentionally faded so it stays a detail. */}
                            <FoxMark
                                className={`pointer-events-none relative z-10 h-6 w-6 shrink-0 -rotate-6 select-none ${styles.watermark}`}
                            />

                            {/* Completed accent line along the bottom edge. */}
                            <span
                                className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] ${styles.accent}`}
                            />
                        </div>

                        {index < STAGES.length - 1 && (
                            <StageConnector state={state} />
                        )}
                    </div>
                );
            })}
        </div>
    );
}
