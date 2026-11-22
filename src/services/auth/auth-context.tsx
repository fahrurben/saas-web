import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { Tokens } from "../types/tokens";
import { AUTH_TOKEN_KEY } from "./config";
import axios from "axios";
import { API_URL } from "../constant";

export type TokensInfo = Tokens | null;

export const AuthTokensContext = createContext<{
  setTokenInfo: (tokensInfo: TokensInfo) => void;
}>({
  setTokenInfo: () => {},
});

interface AuthContextType {
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem(AUTH_TOKEN_KEY),
  );

  const login = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      const res = await axios.post(API_URL + "/accounts/login", {
        email: email,
        password: password,
      });
      setIsLoading(false);

      const { access } = res.data;

      setToken(access);
    } catch (error) {
      throw Error("Invalid credential");
    }
  };

  const logout = () => {
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        isAuthenticated: !!token,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);

  if (!context) {
    throw Error("useAuth must be used within an AuthProvider");
  }

  return context;
};
