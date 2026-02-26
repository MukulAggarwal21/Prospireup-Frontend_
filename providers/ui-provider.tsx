"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface UIContextType {
    isLeftSidebarOpen: boolean;
    isRightSidebarOpen: boolean;
    setLeftSidebarOpen: (open: boolean) => void;
    setRightSidebarOpen: (open: boolean) => void;
    toggleLeftSidebar: () => void;
    toggleRightSidebar: () => void;
}

const UIContext = createContext<UIContextType | undefined>(undefined);

export const UIProvider = ({ children }: { children: ReactNode }) => {
    const [isLeftSidebarOpen, setLeftSidebarOpen] = useState(false);
    const [isRightSidebarOpen, setRightSidebarOpen] = useState(false);

    const toggleLeftSidebar = () => setLeftSidebarOpen(prev => !prev);
    const toggleRightSidebar = () => setRightSidebarOpen(prev => !prev);

    return (
        <UIContext.Provider
            value={{
                isLeftSidebarOpen,
                isRightSidebarOpen,
                setLeftSidebarOpen,
                setRightSidebarOpen,
                toggleLeftSidebar,
                toggleRightSidebar
            }}
        >
            {children}
        </UIContext.Provider>
    );
};

export const useUI = () => {
    const context = useContext(UIContext);
    if (context === undefined) {
        throw new Error("useUI must be used within a UIProvider");
    }
    return context;
};
