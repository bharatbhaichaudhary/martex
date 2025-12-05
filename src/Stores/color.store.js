import { create } from "zustand";

export const useStore = create((set) => ({
  color: "green", 
  darkMode: false,

  setColor: (newColor) => set(() => ({ color: newColor })),
  resetColor: () => set(() => ({ color: "#1976d2" })), 
  applyDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
}));


