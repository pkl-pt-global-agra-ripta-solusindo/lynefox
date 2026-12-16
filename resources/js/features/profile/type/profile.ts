export interface ScanProfileItem {
    id: number;
    name: string;
    zapScanPolicy: string;
    spiderEnabled: boolean;
    ajaxSpiderEnabled: boolean;
    activeScanEnabled: boolean;
    maxDurationMinutes: number;
    scanJobsCount: number;
    targetsCount: number;
    updatedAtHuman: string;
}

export interface ScanProfileFormData {
    name: string;
    zap_scan_policy: string;
    spider_enabled: boolean;
    ajax_spider_enabled: boolean;
    active_scan_enabled: boolean;
    max_duration_minutes: number;
}

export interface ScanProfilePageProps {
    profiles: ScanProfileItem[];
}
