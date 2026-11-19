// Owner: Sujan.
// FAKE login for the frontend phase. Later, login() will call the real API
// and store the JWT; the rest of the app will not need to change.
import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

const FAKE_USERS = {
  member: { id: 2, name: 'Test Member', email: 'member@test.com', role: 'member' },
  admin: { id: 1, name: 'Test Admin', email: 'admin@test.com', role: 'admin' },
};

function loadUser() {
  try {
    return JSON.parse(localStorage.getItem('tbic_user')) || null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadUser);

  // role: 'member' | 'admin'
  const login = (role = 'member') => {
    const u = FAKE_USERS[role];
    setUser(u);
    try {
      localStorage.setItem('tbic_user', JSON.stringify(u));
    } catch {
      /* ignore */
    }
    return u;
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem('tbic_user');
    } catch {
      /* ignore */
    }
  };

  const value = {
    user,
    role: user ? user.role : 'guest',
    isLoggedIn: !!user,
    login,
    logout,
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
