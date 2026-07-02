import { create } from "zustand";

function loadAuth() {
  try {
    return {
      isLoggedIn: localStorage.getItem("isLoggedIn") === "true",
      userName: localStorage.getItem("userName") || "Navneet Kumar",
    };
  } catch {
    return { isLoggedIn: false, userName: "Navneet Kumar" };
  }
}

export const useAuthStore = create((set) => ({
  ...loadAuth(),

  login(name) {
    const userName = name || "Navneet Kumar";
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userName", userName);
    set({ isLoggedIn: true, userName });
  },

  logout() {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userName");
    set({ isLoggedIn: false, userName: "" });
  },

  sync() {
    set(loadAuth());
  },
}));
