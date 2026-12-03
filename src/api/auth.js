import api, { unwrap } from './client';
// Person 3 owns auth; these thin calls back the temporary Login/Signup pages.
export const authApi = {
  me: () => unwrap(api.get('/auth/me')),
  login: (body) => unwrap(api.post('/auth/login', body)),
  register: (body) => unwrap(api.post('/auth/register', body)),
};
