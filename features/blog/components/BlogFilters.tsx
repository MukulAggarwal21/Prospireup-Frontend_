'use client';

/**
 * BlogSearchBar + CategoryFilter
 * Client component — handles user input for category tabs and search.
 */

import React, { memo, useCallback, useTransition } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { Search, SlidersHorizontal } from 'lucide-react';
import type { BlogCategory } from '@/features/blog/types/blog.types';

// ─── Categories Config ────────────────────────────────────────

export const CATEGORIES: { label: string; value: BlogCategory }[] = [
    { label: 'All', value: 'all' },
    { label: 'Economy', value: 'economy' },
    { label: 'Equities', value: 'equities' },
    { label: 'Digital Assets', value: 'digital-assets' },
    { label: 'Property', value: 'property' },
    { label: 'Raw Materials', value: 'raw-materials' },
    { label: 'Fixed Income', value: 'fixed-income' },
    { label: 'FX', value: 'fx' },
];

// ─── Component ────────────────────────────────────────────────

interface BlogFiltersProps {
    currentCategory: BlogCategory;
    currentSearch: string;
}

export const BlogFilters = memo(function BlogFilters({
    currentCategory,
    currentSearch,
}: BlogFiltersProps) {
    const router = useRouter();
    const pathname = usePathname();
    const params = useSearchParams();
    const [, startTransition] = useTransition();

    const pushParams = useCallback(
        (updates: Record<string, string | null>) => {
            const sp = new URLSearchParams(params.toString());
            for (const [k, v] of Object.entries(updates)) {
                if (v === null || v === '' || v === 'all') sp.delete(k);
                else sp.set(k, v);
            }
            startTransition(() => {
                router.push(`${pathname}?${sp.toString()}`, { scroll: false });
            });
        },
        [params, pathname, router]
    );

    return (
        <div className="flex flex-col gap-6">
            {/* ── Header Area ───────────────────────────── */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="flex flex-col gap-1">
                    <h1
                        style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
                        className="text-[32px] font-bold text-zinc-900 tracking-tight"
                    >
                        Market Insights
                    </h1>
                    <p className="text-zinc-500 text-[14px] font-medium" style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
                        Curated intelligence for the modern investor
                    </p>
                </div>

                {/* Modern Search Field */}
                <div className="flex items-center gap-3 w-full md:max-w-[420px]">
                    <div className="relative flex-1 group">
                        <div className="absolute inset-0 bg-indigo-500/5 rounded-xl blur-lg transition-opacity opacity-0 group-focus-within:opacity-100" />
                        <div className="relative">
                            <Search
                                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-indigo-500 transition-colors"
                                size={18}
                            />
                            <input
                                type="search"
                                id="blog-search"
                                placeholder="Search analyses, news, or reports..."
                                defaultValue={currentSearch}
                                onChange={(e) => pushParams({ search: e.target.value, page: null })}
                                style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                                className="w-full pl-11 pr-4 py-3 text-[14px] bg-white rounded-xl border border-zinc-200 text-zinc-800 placeholder:text-zinc-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500/50 transition-all shadow-sm group-hover:border-zinc-300"
                            />
                        </div>
                    </div>
                    <button
                        aria-label="Filter options"
                        className="w-[46px] h-[46px] flex items-center justify-center rounded-xl border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-500 hover:text-zinc-900 transition-all shrink-0 shadow-sm hover:border-zinc-300"
                    >
                        <SlidersHorizontal size={18} />
                    </button>
                </div>
            </div>

            {/* ── Sophisticated Category Tabs ─────────────────────────────────── */}
            <div className="relative flex items-center border-b border-zinc-100">
                <div className="flex items-center gap-8 overflow-x-auto no-scrollbar scroll-smooth">
                    {CATEGORIES.map((cat) => {
                        const isActive = cat.value === currentCategory;
                        return (
                            <button
                                key={cat.value}
                                onClick={() => pushParams({ category: cat.value, page: null })}
                                style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                                className={`
                                    relative py-3.5 text-[14px] font-semibold transition-all duration-200 whitespace-nowrap
                                    ${isActive
                                        ? 'text-indigo-600'
                                        : 'text-zinc-400 hover:text-zinc-600'
                                    }
                                `}
                            >
                                {cat.label}
                                {isActive && (
                                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 rounded-full" />
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Fade effect for scrolling */}
                <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-white to-transparent pointer-events-none" />

                <div className="ml-auto pl-4 hidden md:block">
                    <button className="text-[13px] font-bold text-zinc-900 px-4 py-2 rounded-lg bg-zinc-100/50 hover:bg-zinc-100 transition-colors">
                        View All
                    </button>
                </div>
            </div>
        </div>
    );
});
