"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

// Inline types (previously from @/types/auth.types)
export interface User {
    _id: string;
    email: string;
    fullName: string;
    role: "recruiter" | "student";
    avatar?: string;
    isVerified: boolean;
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
}

interface AuthContextType extends AuthState {
    login: (email: string, password: string) => Promise<void>;
    signup: (data: SignupData) => Promise<void>;
    logout: () => void;
    verifyOtp: (otp: string) => Promise<void>;
    resetPassword: (email: string) => Promise<void>;
    updateUser: (user: Partial<User>) => void;
}

interface SignupData {
    email: string;
    password: string;
    role: "recruiter" | "student";
    fullName: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [state, setState] = useState<AuthState>({
        user: null,
        isAuthenticated: false,
        isLoading: true,
        error: null,
    });

    useEffect(() => {
        // TODO: Check for existing session / refresh token
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            // TODO: Implement session check via API
            setState((prev) => ({ ...prev, isLoading: false }));
        } catch {
            setState((prev) => ({ ...prev, isLoading: false, isAuthenticated: false }));
        }
    };

    const login = async (email: string, password: string) => {
        setState((prev) => ({ ...prev, isLoading: true, error: null }));
        try {
            // TODO: Implement login API call
            console.log("Login:", email, password);
            setState((prev) => ({ ...prev, isLoading: false }));
        } catch (error) {
            setState((prev) => ({
                ...prev,
                isLoading: false,
                error: error instanceof Error ? error.message : "Login failed",
            }));
        }
    };

    const signup = async (data: SignupData) => {
        setState((prev) => ({ ...prev, isLoading: true, error: null }));
        try {
            // TODO: Implement signup API call
            console.log("Signup:", data);
            setState((prev) => ({ ...prev, isLoading: false }));
        } catch (error) {
            setState((prev) => ({
                ...prev,
                isLoading: false,
                error: error instanceof Error ? error.message : "Signup failed",
            }));
        }
    };

    const logout = () => {
        // TODO: Clear tokens, call logout API
        setState({ user: null, isAuthenticated: false, isLoading: false, error: null });
    };

    const verifyOtp = async (otp: string) => {
        // TODO: Implement OTP verification
        console.log("Verify OTP:", otp);
    };

    const resetPassword = async (email: string) => {
        // TODO: Implement password reset
        console.log("Reset password:", email);
    };

    const updateUser = (userData: Partial<User>) => {
        setState((prev) => ({
            ...prev,
            user: prev.user ? { ...prev.user, ...userData } : null,
        }));
    };

    return (
        <AuthContext.Provider
            value={{ ...state, login, signup, logout, verifyOtp, resetPassword, updateUser }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
