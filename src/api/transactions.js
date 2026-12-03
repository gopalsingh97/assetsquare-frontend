import api, { unwrap } from './client';
export const transactionsApi = { list: (params) => unwrap(api.get('/transactions', { params })) };
