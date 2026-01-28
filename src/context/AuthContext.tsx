import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole, AuthContextType } from '../types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Predefined users
const PREDEFINED_USERS = [
  { email: 'admin@gmail.com', password: 'admin123', role: 'admin' as UserRole },
  { email: 'student@gmail.com', password: 'student123', role: 'student' as UserRole },
];

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check if user is stored in localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Check predefined users
    const predefinedUser = PREDEFINED_USERS.find(
      (u) => u.email === email && u.password === password
    );

    if (predefinedUser) {
      const loggedInUser: User = {
        email: predefinedUser.email,
        role: predefinedUser.role,
      };
      setUser(loggedInUser);
      localStorage.setItem('user', JSON.stringify(loggedInUser));
      return true;
    }

    // Check registered students
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const registeredUser = registeredUsers.find(
      (u: { email: string; password: string; role: UserRole }) =>
        u.email === email && u.password === password
    );

    if (registeredUser) {
      const loggedInUser: User = {
        email: registeredUser.email,
        role: registeredUser.role,
        name: registeredUser.name,
      };
      setUser(loggedInUser);
      localStorage.setItem('user', JSON.stringify(loggedInUser));
      return true;
    }

    return false;
  };

  const register = async (email: string, password: string, name: string): Promise<boolean> => {
    // Check if email already exists
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const exists = registeredUsers.some((u: { email: string }) => u.email === email);
    
    // Also check predefined users
    const predefinedExists = PREDEFINED_USERS.some((u) => u.email === email);

    if (exists || predefinedExists) {
      return false;
    }

    // Register new student
    const newUser = {
      email,
      password,
      name,
      role: 'student' as UserRole,
    };

    registeredUsers.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));

    // Auto-login after registration
    const loggedInUser: User = {
      email,
      role: 'student',
      name,
    };
    setUser(loggedInUser);
    localStorage.setItem('user', JSON.stringify(loggedInUser));

    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
