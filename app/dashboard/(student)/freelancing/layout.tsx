"use client";

import React, { useState, useEffect, memo } from 'react';
import { usePathname } from 'next/navigation';
import { FreelanceDashboard, FreelanceRightPanel } from '@/features/freelancing';
import { useUI } from '@/providers/ui-provider';

interface FreelanceLayoutProps {
    children: React.ReactNode;
}

/**
 * FreelanceLayout — Main layout wrapper for the freelance section
 * 
 * Structure: | Left Sidebar (from parent) | Main Content | Right Sidebar |
 * 
 * This layout is rendered INSIDE the DashboardLayout (which provides the left sidebar).
 * It manages:
 * - Displaying FreelanceDashboard as the default view
 * - Rendering sub-pages via {children}
 * - The right sidebar for the freelance module
 * - Mobile toggle states for the right sidebar
 */
export default function FreelanceLayout({ children }: FreelanceLayoutProps) {
    const pathname = usePathname();
    const [isRightSidebarOpen, setIsRightSidebarOpen] = useState(false);
    const { isLeftSidebarOpen, setLeftSidebarOpen } = useUI();

    // Determine if we're on the freelance root (dashboard overview)
    const isFreelanceRoot =
        pathname === '/dashboard/freelancing' ||
        pathname === '/dashboard/freelancing/';

    // Close right sidebar on route change
    useEffect(() => {
        setIsRightSidebarOpen(false);
    }, [pathname]);

    return (
        <div className="flex h-full overflow-hidden">
            {/* Main Content Area */}
            <div className="flex-1 min-w-0 flex flex-col h-full relative">
                {isFreelanceRoot ? (
                    <FreelanceDashboard
                        onToggleLeftSidebar={() => setLeftSidebarOpen(true)}
                        onToggleRightSidebar={() => setIsRightSidebarOpen(true)}
                    />
                ) : (
                    /* In Next.js, children replaces React Router's <Outlet /> */
                    <>{children}</>
                )}
            </div>

            {/* Right Sidebar - Always visible on desktop for the main freelance dashboard */}
            {isFreelanceRoot && (
                <>
                    <div
                        className={`fixed inset-y-0 right-0 z-50 transform transition-transform duration-300 ease-in-out xl:translate-x-0 xl:static xl:inset-auto ${isRightSidebarOpen ? 'translate-x-0' : 'translate-x-full'
                            }`}
                    >
                        <FreelanceRightPanel onClose={() => setIsRightSidebarOpen(false)} />
                    </div>

                    {/* Mobile overlay */}
                    {isRightSidebarOpen && (
                        <div
                            className="fixed inset-0 bg-black/40 z-40 xl:hidden backdrop-blur-sm"
                            onClick={() => setIsRightSidebarOpen(false)}
                        />
                    )}
                </>
            )}
        </div>
    );
}
