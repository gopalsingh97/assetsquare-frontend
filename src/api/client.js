import axios from 'axios';

export const TOKEN_KEY = import.meta.env.VITE_TOKEN_KEY || 'accessToken';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1',
  withCredentials: true,
});

api.interceptors.request.use((cfg) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

// Normalise PS12 error shape: { success:false, error:{ code, message, details } }
api.interceptors.response.use(
  (r) => r,
  (err) => {
    const e = err.response?.data?.error;
    const out = new Error(e?.message || err.message || 'Something went wrong');
    out.code = e?.code;
    out.status = err.response?.status;
    out.details = e?.details;
    if (out.status === 401) window.dispatchEvent(new Event('auth:unauthorized'));
    return Promise.reject(out);
  }
);

// Success shape: { success:true, data, message } -> return `data`
export const unwrap = (promise) => promise.then((r) => r.data.data);
// Same but keep the server message (e.g. "You now own 2% of ...")
export const unwrapWithMessage = (promise) => promise.then((r) => ({ ...r.data.data, _message: r.data.message }));

export default api;
