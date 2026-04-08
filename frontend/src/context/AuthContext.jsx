import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api } from "../api/client";

const TOKEN_KEY = "socilytix_token";
const USER_KEY = "socilytix_user";
const THEME_KEY = "socilytix_theme";

const AuthContext = createContext(undefined);

function parseJSON(value) {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

function normalizeProfile(profile) {
  return {
    id: profile.id,
    fullName: profile.fullName,
    email: profile.email,
    themePreference: profile.themePreference || "DARK",
    connectedPlatforms: profile.connectedPlatforms || [],
  };
}

function fromAuthResponse(payload) {
  return {
    id: payload.userId,
    fullName: payload.fullName,
    email: payload.email,
    themePreference: payload.themePreference || "DARK",
    connectedPlatforms: [],
  };
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(() => parseJSON(localStorage.getItem(USER_KEY)));
  const [theme, setTheme] = useState(
    () => localStorage.getItem(THEME_KEY) || "DARK"
  );
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme.toLowerCase());
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    if (user?.themePreference && user.themePreference !== theme) {
      setTheme(user.themePreference);
    }
  }, [user?.themePreference, theme]);

  const persistSession = (nextToken, nextUser) => {
    setToken(nextToken);
    setUser(nextUser);
    localStorage.setItem(TOKEN_KEY, nextToken);
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
  };

  const clearSession = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  };

  const refreshProfile = async (tokenValue = token) => {
    if (!tokenValue) {
      return null;
    }

    const profile = await api.getProfile(tokenValue);
    const normalized = normalizeProfile(profile);
    setUser(normalized);
    localStorage.setItem(USER_KEY, JSON.stringify(normalized));
    return normalized;
  };

  const signIn = async (payload) => {
    setBusy(true);
    try {
      const response = await api.login(payload);
      const nextUser = fromAuthResponse(response);
      persistSession(response.token, nextUser);
      setTheme(nextUser.themePreference);
      await refreshProfile(response.token);
      return response;
    } finally {
      setBusy(false);
    }
  };

  const signUp = async (payload) => {
    setBusy(true);
    try {
      const response = await api.register(payload);
      const nextUser = fromAuthResponse(response);
      persistSession(response.token, nextUser);
      setTheme(nextUser.themePreference);
      await refreshProfile(response.token);
      return response;
    } finally {
      setBusy(false);
    }
  };

  const signOut = async () => {
    const tokenValue = token;
    if (tokenValue) {
      try {
        await api.logout(tokenValue);
      } catch {
        // Clear local session even if logout audit call fails.
      }
    }
    clearSession();
    setTheme("DARK");
  };

  const updateProfile = async (payload) => {
    if (!token) {
      throw new Error("Not authenticated");
    }
    const profile = await api.updateProfile(token, payload);
    const normalized = normalizeProfile(profile);
    setUser(normalized);
    localStorage.setItem(USER_KEY, JSON.stringify(normalized));
    if (normalized.themePreference) {
      setTheme(normalized.themePreference);
    }
    return normalized;
  };

  const toggleTheme = async () => {
    const next = theme === "DARK" ? "LIGHT" : "DARK";
    setTheme(next);
    if (token) {
      try {
        await updateProfile({ themePreference: next });
      } catch {
        // Keep local theme even if profile update fails.
      }
    }
  };

  useEffect(() => {
    if (!token || user) {
      return;
    }

    refreshProfile().catch(() => {
      clearSession();
    });
  }, [token, user]);

  const value = useMemo(
    () => ({
      token,
      user,
      theme,
      busy,
      isAuthenticated: Boolean(token),
      signIn,
      signUp,
      signOut,
      refreshProfile,
      updateProfile,
      toggleTheme,
    }),
    [token, user, theme, busy]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
