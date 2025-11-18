import React, { createContext, useState, useCallback } from 'react';
import { User, AuthContext as AuthContextType } from '../types';
import { currentUser as defaultUser } from '../data/mockData';

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(defaultUser);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      setCurrentUser(defaultUser);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signup = useCallback(async (email: string, password: string, userData: Partial<User>) => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const newUser: User = {
        id: 'new-user',
        name: userData.name || 'New User',
        email,
        userType: userData.userType || 'client',
        avatar: userData.avatar || '/placeholder.svg?height=200&width=200',
        headline: userData.headline || '',
        bio: userData.bio || '',
        city: userData.city || '',
        rating: 5,
        reviews: 0,
        skills: userData.skills || [],
        verified: false,
        followers: 0,
        following: 0,
      };
      setCurrentUser(newUser);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 300));
      setCurrentUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const value: AuthContextType = {
    currentUser,
    isLoading,
    login,
    signup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
