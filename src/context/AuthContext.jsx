// ⚠️ TEMPORARY STUB — Person 3 owns authentication.
// Replace this file with their AuthContext (keep the exports: AuthProvider, useAuth)
// or point the imports in layouts/routes at theirs.
// It only reads the stored JWT and calls GET /auth/me; login() only stores what the Login page gives it.
import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { authApi } from '@/api/auth';
import { TOKEN_KEY } from '@/api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!localStorage.getItem(TOKEN_KEY));

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
    window.location.assign('/');
  }, []);

  const login = useCallback((token, u) => {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    setUser(u);
  }, []);

  useEffect(() => {
    if (localStorage.getItem(TOKEN_KEY)) {
      authApi
        .me()
        .then((u) => setUser(u.user || u))
        .catch(() => localStorage.removeItem(TOKEN_KEY))
        .finally(() => setLoading(false));
    }
    const onUnauthorized = () => setUser(null);
    window.addEventListener('auth:unauthorized', onUnauthorized);
    return () => window.removeEventListener('auth:unauthorized', onUnauthorized);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, isAuthenticated: !!user, login, logout }}>{children}</AuthContext.Provider>
  );
}
export const useAuth = () => useContext(AuthContext);
