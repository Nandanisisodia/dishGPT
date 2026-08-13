import React, { createContext, useContext, useState, useEffect, useMemo } from "react";
import { registerUser, loginUser, fetchMe } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("dishgpt_token"));
  const [initializing, setInitializing] = useState(true);
  const [authError, setAuthError] = useState(null);

  // On first load, if a token is saved, verify it's still valid and load the user.
  useEffect(() => {
    async function init() {
      if (!token) {
        setInitializing(false);
        return;
      }
      try {
        const data = await fetchMe();
        setUser(data.user);
      } catch (err) {
        // Token expired/invalid — clear it silently.
        localStorage.removeItem("dishgpt_token");
        setToken(null);
        setUser(null);
      } finally {
        setInitializing(false);
      }
    }
    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function register({ name, email, password }) {
    setAuthError(null);
    try {
      const data = await registerUser({ name, email, password });
      localStorage.setItem("dishgpt_token", data.token);
      setToken(data.token);
      setUser(data.user);
      return true;
    } catch (err) {
      setAuthError(err.message);
      return false;
    }
  }

  async function login({ email, password }) {
    setAuthError(null);
    try {
      const data = await loginUser({ email, password });
      localStorage.setItem("dishgpt_token", data.token);
      setToken(data.token);
      setUser(data.user);
      return true;
    } catch (err) {
      setAuthError(err.message);
      return false;
    }
  }

  function logout() {
    localStorage.removeItem("dishgpt_token");
    setToken(null);
    setUser(null);
  }

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: !!token && !!user,
      initializing,
      authError,
      register,
      login,
      logout,
    }),
    [user, token, initializing, authError]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
