import { Head } from '@inertiajs/react';
import type { ReactNode } from 'react';
import LayoutApp from '@/layouts/LayoutApp';

import HeaderReportSection from '@/features/vulnerability/report/components/HeaderReportSection';
import RemediationSection from '@/features/vulnerability/report/components/RemediationSection';
import GeneratedReportsSection from '@/features/vulnerability/report/components/GeneratedReportsSection';
import ProjectSummarySection from '@/features/vulnerability/report/components/ProjectSummarySection';

import type { ReportPageProps } from '@/features/vulnerability/report/type/report';
import {
    downloadRecapHtml,
    printRecapPdf,
} from '@/features/vulnerability/report/utils/reportExport';

export default function ReportPage({
    selectedRange = '30d',
    lastUpdatedText = null,
    overview,
    progressSeries,
    projects,
    findings = [],
    reports,
}: ReportPageProps) {
    const recapData = { selectedRange, overview, projects, findings };

    return (
        <div className="flex w-full flex-col pb-12">
            <Head title="Executive Reporting & PM Summary" />

            <HeaderReportSection
                selectedRange={selectedRange}
                reportsCount={reports.length}
                onExportPdf={() => printRecapPdf(recapData)}
                onExportHtml={() => downloadRecapHtml(recapData)}
            />

            <RemediationSection
                overview={overview}
                progressSeries={progressSeries}
                lastUpdatedText={lastUpdatedText}
            />

            <GeneratedReportsSection reports={reports} />

            <ProjectSummarySection projects={projects} />
        </div>
    );
}

ReportPage.layout = (page: ReactNode) => <LayoutApp>{page}</LayoutApp>;
