import { create } from "zustand";
import { loginApi, signupApi } from "../services/apis/authApi";

interface User {
  id: string;
  username: string;
  email: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (username: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const getStoredAuth = () => {
  const token = localStorage.getItem("auth_token");
  const user = localStorage.getItem("auth_user");
  return {
    token: token || null,
    user: user ? JSON.parse(user) : null,
  };
};

export const useAuthStore = create<AuthState>((set) => ({
  ...getStoredAuth(),
  isAuthenticated: !!getStoredAuth().token,

  login: async (email, password) => {
    try {
      const { token, user } = await loginApi(email, password);
      localStorage.setItem("auth_token", token);
      localStorage.setItem("auth_user", JSON.stringify(user));
      set({ token, user, isAuthenticated: true });
      return true;
    } catch {
      return false;
    }
  },

  signup: async (username, email, password) => {
    try {
      const { token, user } = await signupApi(username, email, password);
      localStorage.setItem("auth_token", token);
      localStorage.setItem("auth_user", JSON.stringify(user));
      set({ token, user, isAuthenticated: true });
      return true;
    } catch {
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
    set({ token: null, user: null, isAuthenticated: false });
  },
}));