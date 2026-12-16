import type {
    ReportFindingRow,
    ReportPageProps,
    ReportProjectRow,
} from '@/features/report/type/report';

const RANGE_LABELS: Record<string, string> = {
    '7d': 'Last 7 Days',
    '30d': 'Last 30 Days',
    '90d': 'Last 90 Days',
    ytd: 'Year to Date',
};

const SEVERITY_ROWS = [
    { level: 'critical', label: 'Critical', color: '#dc2626', tint: '#fee2e2' },
    { level: 'high', label: 'High', color: '#7c3aed', tint: '#ede9fe' },
    { level: 'medium', label: 'Medium', color: '#ca8a04', tint: '#fef9c3' },
    { level: 'low', label: 'Low', color: '#16a34a', tint: '#dcfce7' },
] as const;

const SEVERITY_STYLE: Record<string, { color: string; tint: string }> = {
    critical: { color: '#dc2626', tint: '#fee2e2' },
    high: { color: '#7c3aed', tint: '#ede9fe' },
    medium: { color: '#ca8a04', tint: '#fef9c3' },
    low: { color: '#16a34a', tint: '#dcfce7' },
};

export interface RecapReportData {
    selectedRange: string;
    overview: ReportPageProps['overview'];
    projects: ReportProjectRow[];
    findings: ReportFindingRow[];
}

function escapeHtml(value: string): string {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function formatStatus(status: string): string {
    return status
        .split('_')
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ');
}

/**
 * Builds a standalone recap report covering every target and finding so it can
 * be printed as PDF or downloaded as a single HTML file.
 */
export function buildRecapReportHtml(data: RecapReportData): string {
    const { selectedRange, overview, projects, findings } = data;

    const rangeLabel = RANGE_LABELS[selectedRange] ?? 'Last 30 Days';
    const generatedOn = new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });

    const severityCounts: Record<string, number> = {
        critical: 0,
        high: 0,
        medium: 0,
        low: 0,
    };

    for (const finding of findings) {
        const level = finding.severity.toLowerCase();

        if (level in severityCounts) {
            severityCounts[level] += 1;
        }
    }

    const summaryCells = SEVERITY_ROWS.map(
        (row) => `
            <td style="border:1px solid #d4d4d8;background:${row.tint};padding:14px 10px;text-align:center;">
                <div style="font-family:Arial,Helvetica,sans-serif;font-size:26px;font-weight:700;color:${row.color};line-height:1;">
                    ${severityCounts[row.level]}
                </div>
            </td>`,
    ).join('');

    const summaryLabels = SEVERITY_ROWS.map(
        (row) => `
            <td style="border:1px solid #d4d4d8;background:#fafafa;padding:8px 10px;text-align:center;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:#3f3f46;">
                ${row.label}
            </td>`,
    ).join('');

    const statCards = [
        {
            label: 'Overall Remediation',
            value: `${overview.overallRemediationPercent}%`,
            color: '#0284c7',
        },
        {
            label: 'Mitigated Findings',
            value: String(overview.totalMitigated),
            color: '#16a34a',
        },
        {
            label: 'Avg. Speed to Patch',
            value: `${overview.avgSpeedToPatchDays} d`,
            color: '#3f3f46',
        },
        {
            label: 'Open Critical / High',
            value: String(overview.openCriticalHigh),
            color: '#dc2626',
        },
        {
            label: 'Open Medium / Low',
            value: String(overview.openMediumLow),
            color: '#ca8a04',
        },
        {
            label: 'Total Unresolved',
            value: String(overview.totalUnresolved),
            color: '#7c3aed',
        },
    ]
        .map(
            (card) => `
            <td style="border:1px solid #d4d4d8;background:#fafafa;padding:12px;vertical-align:top;">
                <div style="font-family:Arial,Helvetica,sans-serif;font-size:22px;font-weight:700;color:${card.color};line-height:1.1;">
                    ${escapeHtml(card.value)}
                </div>
                <div style="margin-top:4px;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:#52525b;">
                    ${card.label}
                </div>
            </td>`,
        )
        .join('');

    const projectRows =
        projects.length === 0
            ? `
            <tr>
                <td colspan="6" style="border:1px solid #d4d4d8;padding:10px;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#71717a;text-align:center;">
                    No targets registered.
                </td>
            </tr>`
            : projects
                  .map(
                      (project) => `
                <tr>
                    <td style="border:1px solid #d4d4d8;padding:8px 10px;vertical-align:top;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#18181b;">
                        <div style="font-weight:700;">${escapeHtml(project.name)}</div>
                        <div style="font-family:Consolas,monospace;font-size:10px;color:#71717a;word-break:break-all;">${escapeHtml(project.subtitle)}</div>
                    </td>
                    <td style="border:1px solid #d4d4d8;padding:8px 10px;vertical-align:top;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#3f3f46;">${escapeHtml(project.owner)}</td>
                    <td style="border:1px solid #d4d4d8;padding:8px 10px;vertical-align:top;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#18181b;text-align:center;">${project.progress}%</td>
                    <td style="border:1px solid #d4d4d8;padding:8px 10px;vertical-align:top;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#3f3f46;">${escapeHtml(project.vulnerabilities.join(', '))}</td>
                    <td style="border:1px solid #d4d4d8;padding:8px 10px;vertical-align:top;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#18181b;">${escapeHtml(project.status)}</td>
                    <td style="border:1px solid #d4d4d8;padding:8px 10px;vertical-align:top;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#52525b;white-space:nowrap;">${escapeHtml(project.due)}</td>
                </tr>`,
                  )
                  .join('');

    const findingRows =
        findings.length === 0
            ? `
            <tr>
                <td colspan="5" style="border:1px solid #d4d4d8;padding:10px;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#71717a;text-align:center;">
                    No findings recorded.
                </td>
            </tr>`
            : findings
                  .map((finding) => {
                      const level = finding.severity.toLowerCase();
                      const style =
                          SEVERITY_STYLE[level] ?? SEVERITY_STYLE.low;

                      return `
                <tr>
                    <td style="border:1px solid #d4d4d8;padding:8px 10px;vertical-align:top;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#3f3f46;white-space:nowrap;">${escapeHtml(finding.targetName)}</td>
                    <td style="border:1px solid #d4d4d8;padding:8px 10px;vertical-align:top;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#18181b;">
                        <div style="font-family:Consolas,monospace;font-size:10px;color:#71717a;">${escapeHtml(finding.code)}</div>
                        <div style="font-weight:700;">${escapeHtml(finding.title)}</div>
                        <div style="font-family:Consolas,monospace;font-size:10px;color:#71717a;word-break:break-all;">${escapeHtml(finding.url)}</div>
                    </td>
                    <td style="border:1px solid #d4d4d8;padding:8px 10px;vertical-align:top;text-align:center;">
                        <span style="display:inline-block;border:1px solid ${style.color}33;background:${style.tint};color:${style.color};font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;padding:2px 8px;border-radius:4px;">
                            ${escapeHtml(level.charAt(0).toUpperCase() + level.slice(1))}
                        </span>
                    </td>
                    <td style="border:1px solid #d4d4d8;padding:8px 10px;vertical-align:top;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#3f3f46;white-space:nowrap;">${escapeHtml(formatStatus(finding.status))}</td>
                    <td style="border:1px solid #d4d4d8;padding:8px 10px;vertical-align:top;font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:1.5;color:#3f3f46;">
                        ${escapeHtml(
                            finding.remediationRecommendation ??
                                'No remediation guidance recorded for this finding.',
                        )}
                    </td>
                </tr>`;
                  })
                  .join('');

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>LyneFox Security Remediation Recap</title>
    <style>
        @page { size: A4 portrait; margin: 14mm; }
        * { box-sizing: border-box; }
        body { margin: 0; background: #ffffff; color: #18181b; }
        .page { max-width: 1000px; margin: 0 auto; padding: 28px 24px 40px; }
        @media print { .page { padding: 0; max-width: none; } }
    </style>
</head>
<body>
    <div class="page">
        <div style="border-bottom:3px solid #38bdf8;padding-bottom:14px;margin-bottom:18px;">
            <div style="font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#0284c7;">
                LyneFox Security Operations
            </div>
            <h1 style="margin:6px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:22px;color:#18181b;">
                Security Remediation Recap
            </h1>
            <p style="margin:6px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#52525b;">
                ${escapeHtml(rangeLabel)} &middot; ${projects.length} target${
                    projects.length === 1 ? '' : 's'
                } &middot; ${findings.length} finding${
                    findings.length === 1 ? '' : 's'
                } &middot; ${generatedOn}
            </p>
        </div>

        <h2 style="margin:0 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:0.06em;text-transform:uppercase;color:#3f3f46;">
            Executive Summary
        </h2>
        <table style="width:100%;border-collapse:collapse;margin-bottom:22px;">
            <tr>${statCards}</tr>
        </table>

        <h2 style="margin:0 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:0.06em;text-transform:uppercase;color:#3f3f46;">
            Findings by Severity
        </h2>
        <table style="width:100%;border-collapse:collapse;margin-bottom:22px;">
            <tr>${summaryCells}</tr>
            <tr>${summaryLabels}</tr>
        </table>

        <h2 style="margin:0 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:0.06em;text-transform:uppercase;color:#3f3f46;">
            Target Coverage
        </h2>
        <table style="width:100%;border-collapse:collapse;margin-bottom:22px;">
            <thead>
                <tr style="background:#18181b;">
                    <th style="border:1px solid #18181b;padding:8px 10px;text-align:left;font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:0.06em;text-transform:uppercase;color:#fafafa;">Target</th>
                    <th style="border:1px solid #18181b;padding:8px 10px;text-align:left;font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:0.06em;text-transform:uppercase;color:#fafafa;">Owner</th>
                    <th style="border:1px solid #18181b;padding:8px 10px;text-align:center;font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:0.06em;text-transform:uppercase;color:#fafafa;">Progress</th>
                    <th style="border:1px solid #18181b;padding:8px 10px;text-align:left;font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:0.06em;text-transform:uppercase;color:#fafafa;">Open Findings</th>
                    <th style="border:1px solid #18181b;padding:8px 10px;text-align:left;font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:0.06em;text-transform:uppercase;color:#fafafa;">Status</th>
                    <th style="border:1px solid #18181b;padding:8px 10px;text-align:left;font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:0.06em;text-transform:uppercase;color:#fafafa;">Due</th>
                </tr>
            </thead>
            <tbody>${projectRows}</tbody>
        </table>

        <h2 style="margin:0 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:0.06em;text-transform:uppercase;color:#3f3f46;">
            All Findings &amp; Recommendations
        </h2>
        <table style="width:100%;border-collapse:collapse;">
            <thead>
                <tr style="background:#18181b;">
                    <th style="border:1px solid #18181b;padding:8px 10px;text-align:left;font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:0.06em;text-transform:uppercase;color:#fafafa;width:12%;">Target</th>
                    <th style="border:1px solid #18181b;padding:8px 10px;text-align:left;font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:0.06em;text-transform:uppercase;color:#fafafa;width:36%;">Finding</th>
                    <th style="border:1px solid #18181b;padding:8px 10px;text-align:center;font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:0.06em;text-transform:uppercase;color:#fafafa;width:10%;">Severity</th>
                    <th style="border:1px solid #18181b;padding:8px 10px;text-align:left;font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:0.06em;text-transform:uppercase;color:#fafafa;width:12%;">Status</th>
                    <th style="border:1px solid #18181b;padding:8px 10px;text-align:left;font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:0.06em;text-transform:uppercase;color:#fafafa;width:30%;">Recommendation</th>
                </tr>
            </thead>
            <tbody>${findingRows}</tbody>
        </table>

        <p style="margin:18px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:10px;color:#71717a;">
            Generated by LyneFox. This recap aggregates every registered target and its recorded findings. Verify each fix with evidence before closing the finding.
        </p>
    </div>
</body>
</html>`;
}

export function downloadRecapHtml(data: RecapReportData): void {
    const html = buildRecapReportHtml(data);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'lynefox-security-recap.html';
    link.click();

    URL.revokeObjectURL(url);
}

export function printRecapPdf(data: RecapReportData): void {
    const html = buildRecapReportHtml(data);
    const printWindow = window.open('', '_blank', 'width=1024,height=768');

    if (!printWindow) {
        window.print();

        return;
    }

    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.focus();

    window.setTimeout(() => printWindow.print(), 350);
}
