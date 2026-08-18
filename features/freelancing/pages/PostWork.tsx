/**
 * PostWork — Page shell for the "Post a Freelance Work" feature
 *
 * Follows the established pattern from other freelance sub-pages:
 * - Top bar with breadcrumb and notification bell
 * - Scrollable content area containing the PostWorkForm
 *
 * The form logic lives in components/post-work/PostWorkForm.tsx
 * to maintain clean separation between page shell and business logic.
 */

import React, { memo } from 'react';
import { Menu, Bell } from 'lucide-react';
import PostWorkForm from '@/features/post-work/components/PostWorkForm';

const PostWork = memo(() => {
    return (
        <div className="flex-1 h-full bg-white flex flex-col overflow-hidden">
            {/* Top Bar — consistent with all freelance sub-pages */}
            <header className="h-13 flex items-center justify-between px-5 shrink-0 bg-white z-20 border-b border-zinc-100/50">
                <div className="flex items-center gap-3 text-zinc-400">
                    <div className="xl:cursor-default cursor-pointer xl:pointer-events-none hover:text-zinc-600 transition-colors">
                        <Menu size={18} />
                    </div>
                    <nav aria-label="Breadcrumb">
                        <span className="text-[13px] font-normal">
                            Freelance / Post Freelance Work
                        </span>
                    </nav>
                </div>
                <div className="flex items-center gap-5">
                    <button
                        type="button"
                        className="relative cursor-pointer hover:text-zinc-600 transition-colors"
                        aria-label="Notifications"
                    >
                        <Bell size={18} className="text-zinc-400" />
                    </button>
                </div>
            </header>

            {/* Scrollable form content */}
            <main className="flex-1 overflow-y-auto no-scrollbar">
                <div className="px-5 md:px-6 lg:px-8 xl:px-10 py-6">
                    <PostWorkForm />
                </div>
            </main>
        </div>
    );
});

PostWork.displayName = 'PostWork';

export default PostWork;
