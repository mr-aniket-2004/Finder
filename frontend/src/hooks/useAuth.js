import { createContext, createElement, useContext, useState } from "react";
import {
  getStoredSession,
  isDemoEnabled,
  signInWithPassword,
  signOut,
  signUpWithPassword,
} from "../services/supabase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => getStoredSession());

  const login = async (email, password) => {
    const nextSession = await signInWithPassword(email, password);
    setSession(nextSession);
    return nextSession;
  };

  const signup = async (email, password) => {
    const nextSession = await signUpWithPassword(email, password);
    setSession(nextSession);
    return nextSession;
  };

  const demoLogin = async () => {
    if (!isDemoEnabled()) {
      throw new Error("Demo login is disabled.");
    }
    const email = import.meta.env.VITE_DEMO_EMAIL;
    const password = import.meta.env.VITE_DEMO_PASSWORD;
    if (!email || !password) {
      throw new Error("Set VITE_DEMO_EMAIL and VITE_DEMO_PASSWORD in .env.local.");
    }
    return login(email, password);
  };

  const logout = async () => {
    await signOut();
    setSession(null);
  };

  return createElement(
    AuthContext.Provider,
    {
      value: {
        user: session?.user ?? null,
        isAuthenticated: Boolean(session?.user),
        isDemo: Boolean(session?.user?.isDemo),
        demoEnabled: isDemoEnabled(),
        login,
        signup,
        demoLogin,
        logout,
      },
    },
    children,
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
