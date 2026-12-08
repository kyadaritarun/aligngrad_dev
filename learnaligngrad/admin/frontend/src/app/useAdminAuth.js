import { useCallback, useEffect, useState } from 'react';
import { learnAdminApi } from '../api/learnAdminApi.js';

export default function useAdminAuth() {
  const [token, setToken] = useState(() => localStorage.getItem(learnAdminApi.tokenKey));

  useEffect(() => {
    const onUnauthorized = () => setToken(null);
    window.addEventListener('learn-admin-unauthorized', onUnauthorized);
    return () => window.removeEventListener('learn-admin-unauthorized', onUnauthorized);
  }, []);

  const login = useCallback(async (email, password) => {
    const data = await learnAdminApi.login(email, password);
    if (!data.token) throw new Error(data.error || 'Login failed.');
    localStorage.setItem(learnAdminApi.tokenKey, data.token);
    setToken(data.token);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(learnAdminApi.tokenKey);
    setToken(null);
  }, []);

  return { token, login, logout };
}
