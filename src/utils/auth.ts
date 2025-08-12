import Cookies from 'js-cookie';
import { TOKEN_KEY, REFRESH_TOKEN_KEY } from 'constants';

export const getToken = (): string | null => {
  return Cookies.get(TOKEN_KEY) || null;
};

export const setToken = (token: string, remember: boolean = false): void => {
  const expires = remember ? 30 : 1; // 30 days if remember, 1 day otherwise
  Cookies.set(TOKEN_KEY, token, { expires });
};

export const getRefreshToken = (): string | null => {
  return Cookies.get(REFRESH_TOKEN_KEY) || null;
};

export const setRefreshToken = (token: string, remember: boolean = false): void => {
  const expires = remember ? 30 : 1;
  Cookies.set(REFRESH_TOKEN_KEY, token, { expires });
};

export const removeTokens = (): void => {
  Cookies.remove(TOKEN_KEY);
  Cookies.remove(REFRESH_TOKEN_KEY);
};

export const isTokenExpired = (token: string): boolean => {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const currentTime = Date.now() / 1000;
    return payload.exp < currentTime;
  } catch {
    return true;
  }
};

export const hasPermission = (userPermissions: string[], requiredPermission: string): boolean => {
  return userPermissions.includes(requiredPermission);
};

export const hasAnyPermission = (userPermissions: string[], requiredPermissions: string[]): boolean => {
  return requiredPermissions.some(permission => userPermissions.includes(permission));
};

export const hasAllPermissions = (userPermissions: string[], requiredPermissions: string[]): boolean => {
  return requiredPermissions.every(permission => userPermissions.includes(permission));
};