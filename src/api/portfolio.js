import api, { unwrap } from './client';
export const portfolioApi = { summary: () => unwrap(api.get('/portfolio/summary')) };
