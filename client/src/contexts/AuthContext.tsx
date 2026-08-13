import { createContext, useState, useEffect, type ReactNode } from 'react';
import { api } from '../services/api';


interface User {
  id: number;
  name: string;
  email: string;
}

interface AuthContextData {
  user: User | null;
  isAuthenticated: boolean;
  login: (credentials: any) => Promise<void>;
  logout: () => Promise<void>;
}

// contexto 
export const AuthContext = createContext<AuthContextData>({} as AuthContextData);

// pprovider 
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const response = await api.get('/auth/me');
        setUser(response.data.user); 
      } catch (error) {
        setUser(null);
      }
    };

    checkLogin();
  }, []);

  const login = async ({ email, password }: any) => {
    const response = await api.post('/auth/login', { email, password });
    setUser(response.data.user);
  };

  const logout = async () => {
    await api.post('/auth/logout');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};