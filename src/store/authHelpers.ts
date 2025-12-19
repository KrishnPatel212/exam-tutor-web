export interface User {
  user_metadata: any;
  userId: string;
  email: string;
  firstName?: string;
  lastName?: string;
}

export interface StoredUser extends User {
  password?: string;
}

export interface AuthState {
  user: User | null;
  loading: boolean;
  error?: string | null;
}

export const LOCAL_USERS_KEY = 'al_users';
export const LOCAL_CURRENT_KEY = 'al_currentUser';
export const LOCAL_TOKEN_KEY = 'al_token';

export function setAuthToken(token: string | null) {
  if (token) localStorage.setItem(LOCAL_TOKEN_KEY, token);
  else localStorage.removeItem(LOCAL_TOKEN_KEY);
}

export function getAuthToken(): string | null {
  return localStorage.getItem(LOCAL_TOKEN_KEY);
}

export function readStoredUsers(): StoredUser[] {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) || '[]');
  } catch {
    return [];
  }
}

export function writeStoredUsers(users: StoredUser[]) {
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
}

export function getCurrentUser(): User | null {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_CURRENT_KEY) || 'null');
  } catch {
    return null;
  }
}

export function setCurrentUser(user: User | null) {
  if (user) {
    localStorage.setItem(LOCAL_CURRENT_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(LOCAL_CURRENT_KEY);
  }
}
