"use client";

import React from "react";
import { AuthProvider } from "@/providers/auth-provider";
import { ToastProvider } from "@/providers/toast-provider";
import { UIProvider } from "@/providers/ui-provider";

interface ProvidersProps {
    children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
    return (
        <AuthProvider>
            <UIProvider>
                <ToastProvider>{children}</ToastProvider>
            </UIProvider>
        </AuthProvider>
    );
}
