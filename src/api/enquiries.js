import api, { unwrap } from './client';
export const enquiriesApi = {
  create: ({ propertyId, message }) => unwrap(api.post('/enquiries', { propertyId, message })),
  list: (params) => unwrap(api.get('/enquiries', { params })),
  reply: (id, text) => unwrap(api.post(`/enquiries/${id}/reply`, { text })),
};
