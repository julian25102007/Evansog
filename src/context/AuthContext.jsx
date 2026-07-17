import React, { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

// Usuario de ejemplo, como el mostrado en las pantallas de "Configuración"
const DEFAULT_USER = {
  nombre: 'María Gomez',
  correo: 'maria713@gmail.com',
  telefono: '918 112 6523',
  fechaRegistro: '12/02/2026'
};

export function AuthProvider({ children }) {
  const [role, setRole] = useState(null); // 'coordinador' | 'corista' | null
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const selectRole = useCallback((selectedRole) => {
    setRole(selectedRole);
  }, []);

  const login = useCallback((email) => {
    setUser({ ...DEFAULT_USER, correo: email || DEFAULT_USER.correo });
    setIsAuthenticated(true);
  }, []);

  const register = useCallback((data) => {
    setUser({ ...DEFAULT_USER, ...data });
    setIsAuthenticated(true);
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setUser(null);
    setRole(null);
  }, []);

  const updateUser = useCallback((partial) => {
    setUser((prev) => ({ ...prev, ...partial }));
  }, []);

  const value = {
    role,
    user,
    isAuthenticated,
    selectRole,
    login,
    register,
    logout,
    updateUser,
    isCoordinador: role === 'coordinador'
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return ctx;
}
