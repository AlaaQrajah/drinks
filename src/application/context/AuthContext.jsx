import { useState, useCallback, useMemo } from 'react';
import { localAuthRepository } from '../../infrastructure/repositories/localAuthRepository';
import { AuthContext } from './authContextInstance';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => localAuthRepository.getCurrentUser());

  const login = useCallback((userData) => {
    const saved = localAuthRepository.saveUser(userData);
    setUser(saved);
  }, []);

  const logout = useCallback(() => {
    localAuthRepository.clearUser();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, login, logout, loading: false }),
    [user, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
