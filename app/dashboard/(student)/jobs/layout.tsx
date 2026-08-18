"use client";

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { JobDashboard, JobRightPanel } from '@/features/jobs';
import { useUI } from '@/providers/ui-provider';

interface JobLayoutProps {
    children: React.ReactNode;
}

/**
 * JobLayout — Main layout wrapper for the job section
 *
 * Structure: | Left Sidebar (from parent) | Main Content | Right Sidebar |
 *
 * This layout is rendered INSIDE the DashboardLayout (which provides the left sidebar).
 * It manages:
 * - Displaying JobDashboard as the default view
 * - Rendering sub-pages via {children} (Post a Job, Active Jobs, Past Jobs)
 * - The right sidebar for the job module
 * - Mobile toggle states for the right sidebar
 */
export default function JobLayout({ children }: JobLayoutProps) {
    const pathname = usePathname();
    const [isRightSidebarOpen, setIsRightSidebarOpen] = useState(false);
    const { setLeftSidebarOpen } = useUI();

    // Determine if we're on the job root (dashboard overview)
    const isJobRoot =
        pathname === '/dashboard/jobs' ||
        pathname === '/dashboard/jobs/';

    // Close right sidebar on route change
    useEffect(() => {
        setIsRightSidebarOpen(false);
    }, [pathname]);

    return (
        <div className="flex h-full overflow-hidden">
            {/* Main Content Area */}
            <div className="flex-1 min-w-0 flex flex-col h-full relative">
                {isJobRoot ? (
                    <JobDashboard
                        onToggleLeftSidebar={() => setLeftSidebarOpen(true)}
                        onToggleRightSidebar={() => setIsRightSidebarOpen(true)}
                    />
                ) : (
                    /* In Next.js, children replaces React Router's <Outlet /> */
                    <>{children}</>
                )}
            </div>

            {/* Right Sidebar - Always visible on desktop for the main job dashboard */}
            {isJobRoot && (
                <>
                    <div
                        className={`fixed inset-y-0 right-0 z-50 transform transition-transform duration-300 ease-in-out xl:translate-x-0 xl:static xl:inset-auto ${isRightSidebarOpen ? 'translate-x-0' : 'translate-x-full'
                            }`}
                    >
                        <JobRightPanel onClose={() => setIsRightSidebarOpen(false)} />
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
