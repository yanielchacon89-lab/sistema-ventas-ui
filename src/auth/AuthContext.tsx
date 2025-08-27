// src/auth/AuthContext.tsx
import React, { createContext, useContext, useEffect, useState } from "react";

type AuthContextType = {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  // Al montar, lee el estado persistido
  useEffect(() => {
    const flag = localStorage.getItem("sv_auth");
    setIsAuthenticated(flag === "1");
  }, []);

  const login = () => {
    localStorage.setItem("sv_auth", "1");
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem("sv_auth");
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);