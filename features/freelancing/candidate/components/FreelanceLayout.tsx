'use client';

import React, { useState, useEffect, memo, ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import FreelanceDashboard from '../../pages/FreelanceDashboard';
import FreelanceRightPanel from './FreelanceRightPanel';

/**
 * FreelanceLayout — Main layout wrapper for the freelance section
 * 
 * Structure: | Left Sidebar (from parent) | Main Content | Right Sidebar |
 * 
 * This layout is rendered INSIDE the DashboardLayout (which provides the left sidebar).
 * In Next.js App Router, the parent layout handles the left sidebar toggle.
 * It manages:
 * - Displaying FreelanceDashboard as the default view
 * - Rendering sub-pages via children (Next.js App Router)
 * - The right sidebar for the freelance module
 * - Mobile toggle states for the right sidebar
 */

interface FreelanceLayoutProps {
    children?: ReactNode;
}

const FreelanceLayout = memo(({ children }: FreelanceLayoutProps) => {
    const pathname = usePathname();
    const [isRightSidebarOpen, setIsRightSidebarOpen] = useState(false);

    // In Next.js App Router, sidebar toggle is handled by the parent layout
    const onToggleLeftSidebar = () => { };

    // Determine if we're on the freelance root (dashboard overview)
    const isFreelanceRoot =
        pathname === '/dashboard/freelance' ||
        pathname === '/dashboard/freelance/';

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
                        onToggleLeftSidebar={onToggleLeftSidebar}
                        onToggleRightSidebar={() => setIsRightSidebarOpen(true)}
                    />
                ) : (
                    children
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
});

FreelanceLayout.displayName = 'FreelanceLayout';

export default FreelanceLayout;
