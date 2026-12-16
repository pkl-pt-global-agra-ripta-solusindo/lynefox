import { api } from '@/axios/axios';

export interface ScanSteps {
    spider: boolean;
    ajaxSpider: boolean;
    activeScan: boolean;
}

export const addTaskAPI = (url: string, steps: ScanSteps) => {
    return api.get('/addtask', {
        params: {
            url,
            spider_enabled: steps.spider ? 1 : 0,
            ajax_spider_enabled: steps.ajaxSpider ? 1 : 0,
            active_scan_enabled: steps.activeScan ? 1 : 0,
        },
    });
};
export const checkVersionAPI = () => api.get('/version');
export const scanOWASPAPI = (url: string) => {
    return api.get('/scanowasp', { params: { url } });
};
export const scanOWASPShort = (url: string) => {
    return api.get('/scanowasp/short', { params: { url } });
};
