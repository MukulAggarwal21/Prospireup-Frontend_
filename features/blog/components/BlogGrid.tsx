import React from 'react';
import { BlogCard, BlogCardSkeleton } from './BlogCard';
import type { BlogPost } from '@/features/blog/types/blog.types';

// ─── Blog Grid ────────────────────────────────────────────────

interface BlogGridProps {
    blogs: BlogPost[];
}

export function BlogGrid({ blogs }: BlogGridProps) {
    if (blogs.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="w-14 h-14 rounded-2xl bg-zinc-100 flex items-center justify-center mb-4">
                    <svg
                        className="w-7 h-7 text-zinc-400"
                        fill="none" viewBox="0 0 24 24"
                        stroke="currentColor" strokeWidth={1.5}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round"
                            d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                        />
                    </svg>
                </div>
                <h3
                    style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
                    className="text-[15px] font-bold text-zinc-700 mb-1"
                >
                    No articles found
                </h3>
                <p
                    style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                    className="text-[13px] text-zinc-400 max-w-[240px]"
                >
                    Try a different category or search term.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-6">
            {blogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
            ))}
        </div>
    );
}

// ─── Skeleton ─────────────────────────────────────────────────

export function BlogGridSkeleton({ count = 8 }: { count?: number }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-6">
            {Array.from({ length: count }, (_, i) => (
                <BlogCardSkeleton key={i} />
            ))}
        </div>
    );
}
