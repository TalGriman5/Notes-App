import { createContext, useState, type ReactNode } from 'react';

interface AuthState {
  token: string | null;
  username: string | null;
  name: string | null;
  email: string | null;
}

interface AuthContextProps {
  auth: AuthState;
  login: (token: string, username: string, name: string, email: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextProps>({} as AuthContextProps);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [auth, setAuth] = useState<AuthState>({ token: null, username: null, name: null, email: null });

  const login = (token: string, username: string, name: string, email: string) => {
    setAuth({ token, username, name, email });
  };

  const logout = () => {
    setAuth({ token: null, username: null, name: null, email: null });
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};