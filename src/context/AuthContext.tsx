
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { api, getToken, setToken } from "@/lib/api";

export interface User {
  name: string;
  email: string;
}

interface AuthCtx {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const Ctx = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Restore the session using the JWT token.
  useEffect(() => {
    let cancelled = false;

    const restoreSession = async () => {
      // Remove old local mock accounts and cached user data.
      try {
        localStorage.removeItem("nabta_accounts");
        localStorage.removeItem("nabta_user");
      } catch {
        // Ignore localStorage errors.
      }

      if (!getToken()) return;

      try {
        const res = await api.me();

        if (!cancelled) {
          setUser({ name: res.name, email: res.email });
        }
      } catch {
        if (!cancelled) {
          setToken(null);
          setUser(null);
        }
      }
    };

    void restoreSession();

    return () => {
      cancelled = true;
    };
  }, []);

  const login = async (
    email: string,
    password: string
  ): Promise<boolean> => {
    try {
      const res = await api.login(email.trim().toLowerCase(), password);

      if (!res.token) return false;

      setToken(res.token);
      setUser({ name: res.name, email: res.email });

      return true;
    } catch {
      return false;
    }
  };

  const register = async (
    name: string,
    email: string,
    password: string
  ): Promise<boolean> => {
    try {
      const res = await api.register(
        name.trim(),
        email.trim().toLowerCase(),
        password
      );

      if (!res.token) return false;

      setToken(res.token);
      setUser({ name: res.name, email: res.email });

      return true;
    } catch {
      return false;
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
  };

  return (
    <Ctx.Provider value={{ user, login, register, logout }}>
      {children}
    </Ctx.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(Ctx);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
};
