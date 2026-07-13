import { create } from "zustand";
import { persist } from "zustand/middleware";
import { laravelClient } from "../api/laravelClient";
import { setTokenGetter, setUnauthorizedHandler } from "../api/laravelClient";

export interface AuthUser {
  id?: string;
  nom?: string;
  email?: string;
  role?: string;
}

export interface AuthState {
  token: string | null;
  user: AuthUser | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      isLoggedIn: false,
      login: async (email, password) => {
        const { data } = await laravelClient.post<{ token: string; user?: AuthUser }>(
          "/auth/login",
          { email, password }
        );
        set({ token: data.token, user: data.user ?? null, isLoggedIn: true });
      },
      logout: () => {
        set({ token: null, user: null, isLoggedIn: false });
      },
    }),
    { name: "gg-auth" }
  )
);

setTokenGetter(() => useAuthStore.getState().token);
setUnauthorizedHandler(() => {
  useAuthStore.getState().logout();
});
