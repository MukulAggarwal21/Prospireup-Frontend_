'use client';

/**
 * @file auth-provider.tsx
 * @description Global auth context. Persists the session (tokens + user) in
 * localStorage so it survives page refreshes. All auth state is managed here.
 *
 * Exposes:
 *   user            — the current AuthUser or null
 *   isAuthenticated — derived from user presence
 *   isLoading       — true during the initial session hydration
 *   setAuthSession  — called after successful login / OTP verify
 *   logout          — clears session from memory and localStorage
 */

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { AuthSession, AuthUser } from '@/features/auth/types/auth.types';

// ─── Storage Keys ──────────────────────────────────────────────────────────────

const STORAGE_KEY_SESSION = 'prospireup_session';

// ─── Context Types ─────────────────────────────────────────────────────────────

interface AuthContextState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

interface AuthContextActions {
  setAuthSession: (
    user: AuthUser,
    accessToken: string,
    refreshToken: string,
  ) => void;
  logout: () => void;
}

type AuthContextType = AuthContextState & AuthContextActions;

// ─── Context ───────────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ─── Provider ─────────────────────────────────────────────────────────────────

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  /** Hydrate session from localStorage on first mount. */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_SESSION);
      if (raw) {
        const session: AuthSession = JSON.parse(raw);
        if (session?.user) {
          setUser(session.user);
        }
      }
    } catch {
      // Corrupted storage — ignore and start fresh
      localStorage.removeItem(STORAGE_KEY_SESSION);
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Persist auth session after successful login or OTP verification.
   * Stores accessToken + refreshToken so they can be used by API calls.
   */
  const setAuthSession = useCallback(
    (authUser: AuthUser, accessToken: string, refreshToken: string) => {
      const session: AuthSession = { user: authUser, accessToken, refreshToken };
      localStorage.setItem(STORAGE_KEY_SESSION, JSON.stringify(session));
      setUser(authUser);
    },
    [],
  );

  /** Clear all session data from memory and storage. */
  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY_SESSION);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        isLoading,
        setAuthSession,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ─── Consumer Hook ─────────────────────────────────────────────────────────────

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
