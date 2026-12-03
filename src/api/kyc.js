import api, { unwrap } from './client';
export const kycApi = {
  upload: (formData) =>
    unwrap(api.post('/kyc', formData, { headers: { 'Content-Type': 'multipart/form-data' } })),
};
