import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AuthState, User, UserRole } from '../types';

const AuthContext = createContext<AuthState | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (role: UserRole) => {
    // Mock login logic
    const mockUser: User = {
      id: role === UserRole.ADMIN ? '999' : '888',
      name: role === UserRole.ADMIN ? 'Admin User' : 'Regular User',
      email: role === UserRole.ADMIN ? 'admin@nexus.com' : 'user@nexus.com',
      role: role,
      status: 'active',
      lastLogin: new Date().toISOString(),
      avatar: `https://picsum.photos/100/100?random=${role === UserRole.ADMIN ? 99 : 88}`
    };
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthState => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
