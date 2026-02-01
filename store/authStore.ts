import { create } from "zustand";
import { AuthService } from "@/services/authServices";

interface AuthState {
  access: string | null;
  refresh: string | null;
  isAuthenticated: boolean;

  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  access: null,
  refresh: null,
  isAuthenticated: false,

  login: async (email, password) => {
    const data = await AuthService.login({ email, password });
    set({
      access: data.access,
      refresh: data.refresh,
      isAuthenticated: true,
    });

    localStorage.setItem("access", data.access);
    localStorage.setItem("refresh", data.refresh);
  },

  logout: () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");

    set({
      access: null,
      refresh: null,
      isAuthenticated: false,
    });
  },
}));
