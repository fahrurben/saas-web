import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Tokens } from "../types/tokens";
import { AUTH_TOKEN_KEY, REFRESH_TOKEN_KEY } from "./config";
import axios from "axios";
import { API_URL, TOKEN_DURATION } from "../constant";
import { useNavigate } from "react-router";
import { apiClient } from "../api/axios-client";

export type TokensInfo = Tokens | null;

export const AuthTokensContext = createContext<{
  setTokenInfo: (tokensInfo: TokensInfo) => void;
}>({
  setTokenInfo: () => {},
});

interface AuthContextType {
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  tokenExpiry: Date | null;
  isAuthReady: boolean;
  login: (email: string, password: string) => Promise<void>;
  doRefreshToken: (refreshToken: string) => Promise<string>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem(AUTH_TOKEN_KEY),
  );
  const [refreshToken, setRefreshToken] = useState<string | null>(() =>
    localStorage.getItem(REFRESH_TOKEN_KEY),
  );
  const [tokenExpiry, setTokenExpiry] = useState<Date | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    const reqId = apiClient.interceptors.request.use((config) => {
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    const resId = apiClient.interceptors.response.use(
      (res) => res,
      async (err) => {
        if (err.response?.status === 401) {
          let newToken = "";
          if (refreshToken) {
            newToken = await doRefreshToken(refreshToken);
          }

          if (newToken === "") {
            logout();
          }
        }
        return Promise.reject(err);
      },
    );
    setIsAuthReady(true);

    return () => {
      apiClient.interceptors.request.eject(reqId);
      apiClient.interceptors.response.eject(resId);
    };
  }, [token]);

  const login = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      setIsAuthReady(false);
      const res = await axios.post(API_URL + "/accounts/login", {
        email: email,
        password: password,
      });
      setIsLoading(false);

      const { access, refreshToken } = res.data;

      setToken(access);
      setRefreshToken(refreshToken);
      localStorage.setItem(AUTH_TOKEN_KEY, access);
      localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);

      let tokenExpiry = new Date(Date.now() + TOKEN_DURATION * 60 * 60 * 1000);
      setTokenExpiry(tokenExpiry);
    } catch (error) {
      throw Error("Invalid credential");
    }
  };

  const doRefreshToken = async (refreshToken: string): Promise<string> => {
    try {
      const res = await axios.get(
        API_URL + "/accounts/refresh-token?refreshToken=" + refreshToken,
      );

      const { access } = res.data;
      setToken(access);
      localStorage.setItem(AUTH_TOKEN_KEY, access);

      return access;
    } catch (error) {}

    return "";
  };

  const logout = () => {
    setToken(null);
    setRefreshToken(null);
    setTokenExpiry(null);

    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        refreshToken,
        isAuthenticated: !!token,
        isLoading,
        tokenExpiry,
        isAuthReady,
        login,
        logout,
        doRefreshToken,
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

export const useAuthProtected = () => {
  const context = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (
      context?.isAuthenticated === false ||
      (context?.tokenExpiry && Date.now() > context.tokenExpiry.getTime())
    ) {
      context?.logout();
      navigate("/login");
    }
  }, [context?.isAuthenticated, context?.tokenExpiry]);
};
