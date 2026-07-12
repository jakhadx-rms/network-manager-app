import React, { createContext, useContext, useState } from 'react';
import * as api from './api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    const stored = localStorage.getItem('admin');
    return stored ? JSON.parse(stored) : null;
  });

  const persistSession = (response) => {
    const { token, username, email, role } = response.data;
    localStorage.setItem('token', token);
    localStorage.setItem('admin', JSON.stringify({ username, email, role }));
    setAdmin({ username, email, role });
  };

  const login = async (credentials) => {
    const response = await api.login(credentials);
    persistSession(response);
  };

  const signup = async (details) => {
    const response = await api.signup(details);
    persistSession(response);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('admin');
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, login, signup, logout, isAuthenticated: !!admin }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
