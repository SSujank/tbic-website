// Who is logged in. Frontend phase: users come from the sample data.
// Later, signIn() receives the user + JWT from the real API; pages won't need to change.
import { createContext, useContext, useState } from 'react';
import { db } from '../services/mockDb';
import { publicUser } from '../services/authService';

const AuthContext = createContext(null);
const KEY = 'tbic_user';

function loadUser() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (!saved) return null;
    // Re-read from the "database" so role/suspension changes take effect
    const fresh = db.find('users', saved.id);
    return fresh && fresh.active ? publicUser(fresh) : null;
  } catch {
    return null;
  }
}

function saveUser(u) {
  try {
    if (u) localStorage.setItem(KEY, JSON.stringify(u));
    else localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadUser);

  const signIn = (u) => {
    setUser(u);
    saveUser(u);
  };

  const logout = () => {
    setUser(null);
    saveUser(null);
  };

  const value = { user, role: user ? user.role : 'visitor', isLoggedIn: !!user, signIn, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
