import api, { unwrap } from './client';
export const walletApi = {
  get: () => unwrap(api.get('/wallet')),
  createTopupOrder: (amountPaise) => unwrap(api.post('/wallet/topup/order', { amount: amountPaise })),
  verifyTopup: (payload) => unwrap(api.post('/wallet/topup/verify', payload)),
  withdraw: (payload) => unwrap(api.post('/wallet/withdraw', payload)),
};
