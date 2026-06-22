"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { safeJsonParse } from "@/lib/utils";

export type DemoUser = {
  id: string;
  name: string;
  email: string;
  plan: "Free" | "Pro" | "Team";
};

type StoredUser = DemoUser & { password: string };

type AuthContextValue = {
  user: DemoUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};

const USERS_KEY = "mailforge_demo_users";
const SESSION_KEY = "mailforge_demo_session";
const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function readUsers(): StoredUser[] {
  if (typeof window === "undefined") return [];
  return safeJsonParse<StoredUser[]>(window.localStorage.getItem(USERS_KEY), []);
}

function writeUsers(users: StoredUser[]) {
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<DemoUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = safeJsonParse<DemoUser | null>(window.localStorage.getItem(SESSION_KEY), null);
    setUser(session);
    setLoading(false);
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    loading,
    async login(email, password) {
      const users = readUsers();
      const found = users.find((item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password);
      if (!found) throw new Error("Invalid email or password.");
      const sessionUser: DemoUser = { id: found.id, name: found.name, email: found.email, plan: found.plan };
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
      setUser(sessionUser);
      router.push("/dashboard");
    },
    async register(name, email, password) {
      const users = readUsers();
      const exists = users.some((item) => item.email.toLowerCase() === email.toLowerCase());
      if (exists) throw new Error("User with this email already exists.");
      const created: StoredUser = {
        id: crypto.randomUUID(),
        name,
        email,
        password,
        plan: "Free",
      };
      writeUsers([...users, created]);
      const sessionUser: DemoUser = { id: created.id, name: created.name, email: created.email, plan: created.plan };
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
      setUser(sessionUser);
      router.push("/dashboard");
    },
    logout() {
      window.localStorage.removeItem(SESSION_KEY);
      setUser(null);
      router.push("/");
    },
  }), [loading, router, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
