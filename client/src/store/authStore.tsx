import { create } from "zustand";

interface User {
  username: string;
  email: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

//mock user
const MOCK_USER = {
  username: "sajede",
  email: "saj@gmail.com",
  password: "1234567",
};

const getStoredUser = (): User | null => {
  const stored = localStorage.getItem("auth_user");
  return stored ? JSON.parse(stored) : null;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: getStoredUser(),
  isAuthenticated: !!getStoredUser(),

  login: (email, password) => {
    if (email === MOCK_USER.email && password === MOCK_USER.password) {
      const loggedInUser = { username: MOCK_USER.username, email: MOCK_USER.email };
      localStorage.setItem("auth_user", JSON.stringify(loggedInUser));
      set({ user: loggedInUser, isAuthenticated: true });
      return true;
    }
    return false;
  },

  logout: () => {
    localStorage.removeItem("auth_user");
    set({ user: null, isAuthenticated: false });
  },
}));