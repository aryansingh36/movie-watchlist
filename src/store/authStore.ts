import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export const SESSION_MS = 30 * 60 * 1000;

interface AuthState {
  token: string | null;
  username: string | null;
  expiresAt: number | null;
  login: (username: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      username: null,
      expiresAt: null,
      // Simulated: a real server would check the password and issue the token.
      login: (username) =>
        set({ username, token: `demo-${crypto.randomUUID()}`, expiresAt: Date.now() + SESSION_MS }),
      logout: () => set({ token: null, username: null, expiresAt: null }),
    }),
    { name: 'watchlist-auth', storage: createJSONStorage(() => sessionStorage) },
  ),
);

export const isSessionValid = (token: string | null, expiresAt: number | null): boolean =>
  token !== null && expiresAt !== null && Date.now() < expiresAt;
