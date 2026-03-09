const ADMIN_PASSWORD_KEY = 'coiffurebf_admin_pass';
const AUTH_SESSION_KEY = 'coiffurebf_admin_auth';
const DEFAULT_PASSWORD = 'admin1234';

export const getAdminPassword = (): string => {
  try {
    return localStorage.getItem(ADMIN_PASSWORD_KEY) ?? DEFAULT_PASSWORD;
  } catch {
    return DEFAULT_PASSWORD;
  }
};

export const setAdminPassword = (password: string): void => {
  try {
    localStorage.setItem(ADMIN_PASSWORD_KEY, password);
  } catch {}
};

export const login = (password: string): boolean => {
  if (password === getAdminPassword()) {
    try {
      sessionStorage.setItem(AUTH_SESSION_KEY, 'true');
    } catch {}
    return true;
  }
  return false;
};

export const logout = (): void => {
  try {
    sessionStorage.removeItem(AUTH_SESSION_KEY);
  } catch {}
};

export const isAuthenticated = (): boolean => {
  try {
    return sessionStorage.getItem(AUTH_SESSION_KEY) === 'true';
  } catch {
    return false;
  }
};
