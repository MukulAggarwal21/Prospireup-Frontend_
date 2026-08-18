"use client";

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Sidebar, RightSidebar, DashboardMain } from '@/features/dashboard';
import { useUI } from '@/providers/ui-provider';

interface DashboardLayoutProps {
    children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
    const pathname = usePathname();
    const {
        isLeftSidebarOpen,
        isRightSidebarOpen,
        setLeftSidebarOpen,
        setRightSidebarOpen,
        toggleLeftSidebar,
        toggleRightSidebar
    } = useUI();

    // Check if we are on the main dashboard overview
    const isOverview = pathname === '/dashboard' || pathname === '/dashboard/';
    // Check if we are in the freelancing section (has its own right sidebar)
    const isFreelanceSection = pathname.startsWith('/dashboard/freelancing');
    // Check if we are in the jobs section (has its own right sidebar)
    const isJobSection = pathname.startsWith('/dashboard/jobs');
    // Check if we are on the onboarding page (sidebar is locked, right sidebar shown)
    const isOnboarding = pathname.startsWith('/dashboard/onboarding');

    // Close sidebars on route change
    useEffect(() => {
        setLeftSidebarOpen(false);
        setRightSidebarOpen(false);
    }, [pathname, setLeftSidebarOpen, setRightSidebarOpen]);

    return (
        <div className="h-screen overflow-hidden bg-white text-zinc-900 flex relative antialiased selection:bg-blue-100 selection:text-blue-900">

            {/* Left Sidebar - Responsive Wrapper */}
            <div className={`fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out xl:translate-x-0 xl:static xl:inset-auto ${isLeftSidebarOpen ? 'translate-x-0' : '-translate-x-full'
                }`}>
                <Sidebar onClose={() => setLeftSidebarOpen(false)} locked={isOnboarding} />
            </div>

            {/* Mobile Overlay for Left Sidebar */}
            {isLeftSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-40 xl:hidden backdrop-blur-sm"
                    onClick={() => setLeftSidebarOpen(false)}
                />
            )}

            {/* Main Content Area */}
            <div className="flex-1 min-w-0 flex flex-col h-full relative">
                {/* If isOverview is true, render DashboardMain with mobile props */}
                {isOverview ? (
                    <DashboardMain
                        onToggleLeftSidebar={() => setLeftSidebarOpen(true)}
                        onToggleRightSidebar={() => setRightSidebarOpen(true)}
                    />
                ) : (
                    /* flex + h-full so child pages (Messages, etc.) can fill all space */
                    <div className="flex flex-col flex-1 h-full min-h-0">
                        {children}
                    </div>
                )}
            </div>

            {/* RightSidebar — shown on the main overview and the onboarding page */}
            {(isOverview || isOnboarding) && (
                <>
                    <div className={`fixed inset-y-0 right-0 z-50 transform transition-transform duration-300 ease-in-out xl:translate-x-0 xl:static xl:inset-auto ${isRightSidebarOpen ? 'translate-x-0' : 'translate-x-full'
                        }`}>
                        <RightSidebar onClose={() => setRightSidebarOpen(false)} />
                    </div>

                    {/* Mobile Overlay for Right Sidebar */}
                    {isRightSidebarOpen && (
                        <div
                            className="fixed inset-0 bg-black/40 z-40 xl:hidden backdrop-blur-sm"
                            onClick={() => setRightSidebarOpen(false)}
                        />
                    )}
                </>
            )}
        </div>
    );
}
