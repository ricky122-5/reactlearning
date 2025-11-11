import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import authService from "../services/authService";
import storage from "../services/storage";
import logger from "../utils/logger";

const STORAGE_KEY = "tasktrainer:user";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initialLoading, setInitialLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function bootstrap() {
      try {
        const cachedUser = await storage.getItem(STORAGE_KEY);
        if (cachedUser && isMounted) {
          setUser(cachedUser);
        }
      } catch (error) {
        logger.error("Failed to load auth state", error);
      } finally {
        if (isMounted) {
          setInitialLoading(false);
        }
      }
    }

    bootstrap();

    return () => {
      isMounted = false;
    };
  }, []);

  const persistUser = useCallback(async (nextUser) => {
    if (nextUser) {
      await storage.setItem(STORAGE_KEY, nextUser);
    } else {
      await storage.removeItem(STORAGE_KEY);
    }
  }, []);

  const signInAnonymously = useCallback(async () => {
    setAuthLoading(true);
    try {
      const session = await authService.signInAnonymously();
      setUser(session.user);
      await persistUser(session.user);
      return session.user;
    } finally {
      setAuthLoading(false);
    }
  }, [persistUser]);

  const signOut = useCallback(async () => {
    setAuthLoading(true);
    try {
      await authService.signOut();
      setUser(null);
      await persistUser(null);
    } finally {
      setAuthLoading(false);
    }
  }, [persistUser]);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      initialLoading,
      loading: authLoading,
      signInAnonymously,
      signOut,
      // TODO: Add email/password + magic link flows to mirror Supabase auth.
    }),
    [authLoading, initialLoading, signInAnonymously, signOut, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export default AuthProvider;
