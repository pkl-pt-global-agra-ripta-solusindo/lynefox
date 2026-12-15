import axios from 'axios';

// Relative by default so the bundle works on localhost, a LAN IP, or a
// domain. Only set VITE_API_BASE_URL when an external API origin is needed.
const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();

export const api = axios.create({
    baseURL:
        configuredBaseUrl && configuredBaseUrl.length > 0
            ? configuredBaseUrl
            : '/api',
});
