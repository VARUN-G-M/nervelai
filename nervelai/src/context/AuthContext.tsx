'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  provider?: string;
  phone?: string;
}

export interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  login: (email: string, password?: string) => Promise<void>;
  signup: (arg1: string, arg2: string, arg3?: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loginWithLinkedIn: () => Promise<void>;
  loginWithPhone: (phone: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Restore session from localStorage on client mount
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('nervelai_user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch {
      // Ignore localStorage read errors in SSR/incognito
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveUserSession = (userData: User | null) => {
    setUser(userData);
    try {
      if (userData) {
        localStorage.setItem('nervelai_user', JSON.stringify(userData));
      } else {
        localStorage.removeItem('nervelai_user');
      }
    } catch {
      // Ignore localStorage errors
    }
  };

  const login = useCallback(async (email: string, _password?: string) => {
    // Simulated authentication
    const namePart = email.split('@')[0];
    const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
    const mockUser: User = {
      id: 'usr_' + Math.random().toString(36).substring(2, 9),
      name: formattedName || 'Maker',
      email,
      provider: 'email',
    };
    saveUserSession(mockUser);
  }, []);

  const signup = useCallback(async (arg1: string, arg2: string, arg3?: string) => {
    // Supports signup(email, password, name) or signup(name, email, password)
    let email = arg1;
    let name = arg3 || arg1.split('@')[0];

    if (arg1.includes('@')) {
      email = arg1;
      name = arg3 || arg1.split('@')[0];
    } else if (arg2 && arg2.includes('@')) {
      name = arg1;
      email = arg2;
    }

    const mockUser: User = {
      id: 'usr_' + Math.random().toString(36).substring(2, 9),
      name: name || 'Maker',
      email: email || 'maker@nervelai.com',
      provider: 'email',
    };
    saveUserSession(mockUser);
  }, []);

  const loginWithGoogle = useCallback(async () => {
    const mockUser: User = {
      id: 'usr_g_' + Math.random().toString(36).substring(2, 9),
      name: 'Google Student',
      email: 'student@gmail.com',
      provider: 'google',
    };
    saveUserSession(mockUser);
  }, []);

  const loginWithLinkedIn = useCallback(async () => {
    const mockUser: User = {
      id: 'usr_li_' + Math.random().toString(36).substring(2, 9),
      name: 'Hardware Engineer',
      email: 'engineer@linkedin.com',
      provider: 'linkedin',
    };
    saveUserSession(mockUser);
  }, []);

  const loginWithPhone = useCallback(async (phone: string) => {
    const mockUser: User = {
      id: 'usr_ph_' + Math.random().toString(36).substring(2, 9),
      name: 'IoT Maker',
      email: `user_${phone.slice(-4)}@nervelai.com`,
      phone,
      provider: 'phone',
    };
    saveUserSession(mockUser);
  }, []);

  const logout = useCallback(() => {
    saveUserSession(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        isLoading,
        login,
        signup,
        loginWithGoogle,
        loginWithLinkedIn,
        loginWithPhone,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
