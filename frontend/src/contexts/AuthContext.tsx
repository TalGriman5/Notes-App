import { createContext, useState, type ReactNode } from 'react';

interface AuthState {
  token: string | null;
  username: string | null;
}

interface AuthContextProps {
  auth: AuthState;
  login: (token: string, username: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextProps>({} as AuthContextProps);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  // keeping the token in react state
  const [auth, setAuth] = useState<AuthState>({ token: null, username: null });

  const login = (token: string, username: string) => {
    setAuth({ token, username });
  };

  const logout = () => {
    setAuth({ token: null, username: null });
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};