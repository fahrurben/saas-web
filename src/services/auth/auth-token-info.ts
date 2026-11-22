import type { TokensInfo } from "./auth-context";
import { AUTH_TOKEN_KEY } from "./config";

export function getTokenInfo(): TokensInfo {
  const authStr = localStorage.getItem(AUTH_TOKEN_KEY);
  if (authStr) {
    return JSON.parse(authStr);
  }

  return null;
}

export function setTokenInfo(tokens: TokensInfo) {
  localStorage.setItem(AUTH_TOKEN_KEY, JSON.stringify(tokens));
}
