import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { Menu, Bell, Layout } from 'lucide-react';
import { fetchBlogs } from '@/features/blog/api/blog.api';
import { BlogGrid, BlogGridSkeleton } from '@/features/blog/components/BlogGrid';
import { BlogFilters } from '@/features/blog/components/BlogFilters';
import type { BlogCategory } from '@/features/blog/types/blog.types';

// ─── Metadata ────────────────────────────────────────────────

export const metadata: Metadata = {
    title: 'Blog | ProspireUp',
    description:
        'Stay ahead with ProspireUp market insights, economic analysis, and financial commentary.',
};

// ISR — revalidate every hour
export const revalidate = 3600;

// ─── Search Params ───────────────────────────────────────────

interface PageProps {
    searchParams: Promise<{
        category?: string;
        search?: string;
        page?: string;
    }>;
}

// ─── Page (Server Component) ─────────────────────────────────

export default async function BlogsPage({ searchParams }: PageProps) {
    const sp = await searchParams;
    const category = (sp.category ?? 'all') as BlogCategory;
    const search = sp.search ?? '';

    const res = await fetchBlogs({ category, search });
    const blogs = res.success ? res.data : [];

    return (
        <div className="flex flex-col flex-1 h-full min-h-0 bg-white overflow-hidden">

            {/* ── TopStrip ── */}
            <TopBar activeCrumb="Blog" />

            {/* ── Scrollable content ── */}
            <div className="flex-1 overflow-y-auto no-scrollbar scroll-smooth">
                {/* Modern Cinematic Header Section */}
                <div className="relative pt-2 pb-8 px-6 md:px-12 bg-white overflow-hidden">
                    {/* Background Accents */}
                    <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-indigo-50/50 rounded-full blur-[120px] pointer-events-none" />
                    <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[400px] h-[400px] bg-blue-50/30 rounded-full blur-[100px] pointer-events-none" />

                    <div className="relative max-w-7xl mx-auto">
                        <BlogFilters
                            currentCategory={category}
                            currentSearch={search}
                        />
                    </div>
                </div>

                {/* Grid Content Background Area */}
                <div className="relative flex-1 bg-zinc-50/50 min-h-screen">
                    <div className="px-6 md:px-12 py-4 max-w-7xl mx-auto">

                        {/* Section Header for Grid */}
                        {/* <div className="flex items-center justify-between mb-8">
                            <h2 className="text-[14px] font-bold text-zinc-400 uppercase tracking-[0.2em]" style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
                                Recent Publications
                            </h2>
                            <div className="h-px flex-1 bg-zinc-100 ml-6 mr-6 hidden sm:block" />
                        </div> */}

                        {/* Blog grid (suspended so we can show skeleton) */}
                        <Suspense fallback={<BlogGridSkeleton count={12} />}>
                            <BlogGrid blogs={blogs} />
                        </Suspense>

                    </div>

                    {/* Simple Bottom Spacing */}
                    <div className="h-20" />
                </div>
            </div>
        </div>
    );
}

// ─── TopBar (Server Component) ───────────────────────────────

function TopBar({ activeCrumb }: { activeCrumb?: string }) {
    return (
        <div className="relative h-[54px] flex items-center justify-between px-4 md:px-6 shrink-0 bg-white z-20 border-b border-zinc-100">
            <div className="flex items-center gap-3 min-w-0">
                <div className="xl:cursor-default cursor-pointer xl:pointer-events-none text-zinc-400 hover:text-zinc-600 transition-colors shrink-0">
                    <Menu size={18} />
                </div>
                {/* Book/blog icon */}
                <svg className="w-4 h-4 text-zinc-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <div className="flex items-center gap-1.5" style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
                    <span className="text-[13px] text-zinc-400 font-medium">Blog</span>
                    {activeCrumb && activeCrumb !== 'Blog' && (
                        <>
                            <svg className="w-3 h-3 text-zinc-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                            <span className="text-[13px] font-semibold text-zinc-700 truncate" style={{ fontFamily: 'var(--font-outfit), sans-serif' }}>
                                {activeCrumb}
                            </span>
                        </>
                    )}
                </div>
            </div>
            <div className="flex items-center gap-4 shrink-0">
                <div className="relative cursor-pointer">
                    <Bell size={18} className="text-zinc-400" />
                    <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-red-500 rounded-full border border-white translate-x-0.5 -translate-y-0.5" />
                </div>
                <div className="cursor-pointer">
                    <Layout size={18} className="text-zinc-400" />
                </div>
            </div>
        </div>
    );
}
