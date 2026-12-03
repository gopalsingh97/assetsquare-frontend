import api, { unwrap, unwrapWithMessage } from './client';
export const investmentsApi = {
  // Server computes amount = units × unitPrice. We only send propertyId + units.
  create: ({ propertyId, units }) => unwrapWithMessage(api.post('/investments', { propertyId, units })),
  mine: () => unwrap(api.get('/investments/me')),
};
