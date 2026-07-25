// ============================================
// NagarSeva - Authentication Hook
// Supports Firebase (if env vars exist) or demo mode with local state
// ============================================

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import type { User, AuthState, UserRole } from '@/types';
import { config } from '@/config';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string, role: UserRole) => Promise<void>;
  logout: () => void;
  loginAsDemo: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Demo users
const DEMO_USERS: Record<UserRole, User> = {
  citizen: {
    id: 'demo-citizen-1',
    email: 'citizen@demo.com',
    name: 'Rahul Sharma',
    role: 'citizen',
  },
  authority: {
    id: 'demo-authority-1',
    email: 'authority@demo.com',
    name: 'Dr. Priya Patel',
    role: 'authority',
    department: 'Municipal Corporation',
  },
  admin: {
    id: 'demo-admin-1',
    email: 'admin@nagarseva.gov.in',
    name: 'Admin User',
    role: 'admin',
    department: 'NagarSeva Administration',
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
    isDemoMode: false,
  });

  useEffect(() => {
    // Check for saved auth in localStorage
    const savedUser = localStorage.getItem('nagarseva_user');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        setState({
          user,
          isAuthenticated: true,
          isLoading: false,
          isDemoMode: true,
        });
      } catch {
        localStorage.removeItem('nagarseva_user');
        setState((prev) => ({ ...prev, isLoading: false }));
      }
    } else {
      setState((prev) => ({ ...prev, isLoading: false }));
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setState((prev) => ({ ...prev, isLoading: true }));
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Demo: accept any email/password and create a citizen user
    const user: User = {
      id: `user-${Date.now()}`,
      email,
      name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      role: email.includes('authority') ? 'authority' : 'citizen',
      department: email.includes('authority') ? 'Municipal Corporation' : undefined,
    };

    localStorage.setItem('nagarseva_user', JSON.stringify(user));
    setState({ user, isAuthenticated: true, isLoading: false, isDemoMode: true });
  }, []);

  const register = useCallback(async (email: string, _password: string, name: string, role: UserRole) => {
    setState((prev) => ({ ...prev, isLoading: true }));
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const user: User = {
      id: `user-${Date.now()}`,
      email,
      name,
      role,
      department: role === 'authority' ? 'Municipal Corporation' : undefined,
    };

    localStorage.setItem('nagarseva_user', JSON.stringify(user));
    setState({ user, isAuthenticated: true, isLoading: false, isDemoMode: true });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('nagarseva_user');
    setState({ user: null, isAuthenticated: false, isLoading: false, isDemoMode: false });
  }, []);

  const loginAsDemo = useCallback((role: UserRole) => {
    const user = DEMO_USERS[role];
    localStorage.setItem('nagarseva_user', JSON.stringify(user));
    setState({ user, isAuthenticated: true, isLoading: false, isDemoMode: true });
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout, loginAsDemo }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default useAuth;
