
import { createContext, useContext, useState } from "react";
import api from "../lib/api";

const AuthCtx = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const role = localStorage.getItem("role");
    const email = localStorage.getItem("email");
    return role ? { role, email } : null;
  });

  async function login(email, password) {
    const { data } = await api.post("/auth/login", { email, password });
    localStorage.setItem("access", data.access);
    localStorage.setItem("refresh", data.refresh);
    localStorage.setItem("role", data.role);
    localStorage.setItem("email", data.email);
    api.defaults.headers.common.Authorization = `Bearer ${data.access}`;
    setUser({ role: data.role, email: data.email });
  }

  function logout() {
    localStorage.clear();
    setUser(null);
  }

  return <AuthCtx.Provider value={{ user, login, logout }}>{children}</AuthCtx.Provider>;
}
export const useAuth = () => useContext(AuthCtx);
