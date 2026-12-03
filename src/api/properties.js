import api, { unwrap } from './client';
export const propertiesApi = {
  list: (params) => unwrap(api.get('/properties', { params })),
  get: (id) => unwrap(api.get(`/properties/${id}`)),
};
