import { createContext, useContext, useState } from "react";
import { api, setToken } from "../api/client";

const AuthCtx = createContext();
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const authenticate = async (mode, email, password) => {
    const data = await api(`/auth/${mode}`, { method: "POST", body: { email, password } });
    // if you register but get no token back, call login right after
    setToken(data.token);
    setUser(data.user || { email });
  };

  const logout = () => { setToken(null); setUser(null); };

  return (
    <AuthCtx.Provider value={{ user, authenticate, logout }}>
      {children}
    </AuthCtx.Provider>
  );
}