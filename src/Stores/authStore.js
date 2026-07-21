import { create } from "zustand";
import axios from "axios";

const API_URL = "http://localhost:5001/api";

export const useAuthStore = create((set, get) => ({
  user: JSON.parse(localStorage.getItem("user")) || null,
  token: localStorage.getItem("token") || null,
  isAuthenticated: !!localStorage.getItem("token"),
  isLoading: false,
  error: null,

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.post(`${API_URL}/auth/login`, {
        email,
        password,
      });

      const { token, ...userData } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(userData));

      set({
        user: userData,
        token: token,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
      return { success: true, user: userData };
    } catch (error) {
      const errorMsg =
        error.response?.data?.message || "Login failed. Please check credentials.";
      set({ isLoading: false, error: errorMsg });
      return { success: false, error: errorMsg };
    }
  },

  register: async (name, email, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.post(`${API_URL}/auth/register`, {
        name,
        email,
        password,
      });

      const { token, ...userData } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(userData));

      set({
        user: userData,
        token: token,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
      return { success: true, user: userData };
    } catch (error) {
      const errorMsg =
        error.response?.data?.message || "Registration failed. Try again.";
      set({ isLoading: false, error: errorMsg });
      return { success: false, error: errorMsg };
    }
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      error: null,
    });
  },

  clearError: () => set({ error: null }),
}));
