import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

const ACCOUNTS = [
  { username: 'admin', password: 'admin123', name: 'Ahmed Hassan', role: 'admin' },
  { username: 'owner', password: 'owner123', name: 'Mona Adel', role: 'owner' },
  { username: 'student', password: 'student123', name: 'Youssef Ali', role: 'student' }
];

const STORAGE_KEY = 'reactstore-session';

export const homeForRole = (role) => {
  if (role === 'admin') return '/add-product';
  if (role === 'owner') return '/cart';
  return '/';
};

const readSession = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (err) {
    return null;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readSession);

  const login = (username, password) => {
    const account = ACCOUNTS.find(
      (item) => item.username === username.trim() && item.password === password
    );
    if (!account) {
      return { ok: false, error: 'Invalid username or password.' };
    }
    const session = { username: account.username, name: account.name, role: account.role };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    setUser(session);
    return { ok: true, user: session };
  };

  const logout = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, accounts: ACCOUNTS, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
