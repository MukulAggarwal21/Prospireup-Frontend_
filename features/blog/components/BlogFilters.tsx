'use client';

/**
 * BlogFilters
 *
 * Search: controlled input + 400 ms debounce.
 *   Focus restoration: when the navigation transition settles (isPending → false),
 *   the input is re-focused — cursor NEVER leaves on its own.
 *
 * View All: ResizeObserver detects horizontal overflow → renders a pill-dropdown
 *   with every category in a compact grid, visible only when tabs don't fit.
 */

import React, {
    memo, useCallback, useEffect, useRef, useState, useTransition,
} from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { Search, SlidersHorizontal, ChevronDown, X } from 'lucide-react';
import type { Category } from '@/features/blog/types/blog.types';

// ─── Props ────────────────────────────────────────────────────

interface BlogFiltersProps {
    currentCategory: string; // slug or 'all'
    currentSearch: string;
    categories: Category[];
}

// ─── Component ────────────────────────────────────────────────

export const BlogFilters = memo(function BlogFilters({
    currentCategory,
    currentSearch,
    categories,
}: BlogFiltersProps) {
    const router   = useRouter();
    const pathname = usePathname();
    const params   = useSearchParams();
    const [isPending, startTransition] = useTransition();

    // ── Search ──────────────────────────────────────────────────

    const [searchValue, setSearchValue] = useState(currentSearch);
    const inputRef    = useRef<HTMLInputElement>(null);
    const refocusRef  = useRef(false);   // persists between renders without re-render cost
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    /**
     * When the navigation transition settles (isPending: true → false),
     * restore input focus and move cursor to end.
     * This is the definitive fix: it works even if React re-renders the component
     * during the transition because we use a ref (not state) to track intent.
     */
    useEffect(() => {
        if (!isPending && refocusRef.current) {
            const input = inputRef.current;
            if (input) {
                input.focus();
                const end = input.value.length;
                input.setSelectionRange(end, end);
            }
            refocusRef.current = false;
        }
    }, [isPending]);

    const handleSearchChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            const val = e.target.value;
            setSearchValue(val);

            // Signal that focus should be restored once navigation settles
            refocusRef.current = true;

            if (debounceRef.current) clearTimeout(debounceRef.current);
            debounceRef.current = setTimeout(() => {
                const sp = new URLSearchParams(params.toString());
                if (val.trim()) sp.set('search', val.trim());
                else            sp.delete('search');
                sp.delete('page');
                startTransition(() => {
                    router.push(`${pathname}?${sp.toString()}`, { scroll: false });
                });
            }, 400);
        },
        [params, pathname, router],
    );

    // Cleanup debounce timer on unmount
    useEffect(() => () => {
        if (debounceRef.current) clearTimeout(debounceRef.current);
    }, []);

    // ── Category navigation ──────────────────────────────────────

    const pushCategory = useCallback(
        (slug: string | null) => {
            const sp = new URLSearchParams(params.toString());
            if (slug && slug !== 'all') sp.set('category', slug);
            else                         sp.delete('category');
            sp.delete('page');
            startTransition(() => {
                router.push(`${pathname}?${sp.toString()}`, { scroll: false });
            });
        },
        [params, pathname, router],
    );

    const selectCategory = useCallback(
        (slug: string | null) => {
            setDropdownOpen(false);
            pushCategory(slug);
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [pushCategory],
    );

    // ── View All / overflow detection ───────────────────────────

    const tabsRef     = useRef<HTMLDivElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const [hasOverflow, setHasOverflow]   = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);

    // Observe the tab strip width; show "View All" only when content overflows
    useEffect(() => {
        const el = tabsRef.current;
        if (!el) return;
        const check = () => setHasOverflow(el.scrollWidth > el.clientWidth + 2);
        check();
        const ro = new ResizeObserver(check);
        ro.observe(el);
        return () => ro.disconnect();
    }, [categories]);

    // Close dropdown on outside click
    useEffect(() => {
        if (!dropdownOpen) return;
        const handler = (e: MouseEvent) => {
            if (!dropdownRef.current?.contains(e.target as Node)) setDropdownOpen(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, [dropdownOpen]);

    const isAllActive = !currentCategory || currentCategory === 'all';

    return (
        <div className="flex flex-col gap-6">

            {/* ── Header + Search row ── */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">

                <div className="flex flex-col gap-1">
                    <h1
                        style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
                        className="text-[32px] font-bold text-zinc-900 tracking-tight"
                    >
                        Market Insights
                    </h1>
                    <p
                        style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                        className="text-zinc-500 text-[14px] font-medium"
                    >
                        Curated intelligence for the modern investor
                    </p>
                </div>

                {/* Search */}
                <div className="flex items-center gap-3 w-full md:max-w-[420px]">
                    <div className="relative flex-1 group">
                        <div className="absolute inset-0 bg-indigo-500/5 rounded-xl blur-lg opacity-0 group-focus-within:opacity-100 transition-opacity" />
                        <div className="relative">
                            <Search
                                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-indigo-500 transition-colors pointer-events-none"
                                size={18}
                            />
                            <input
                                ref={inputRef}
                                type="search"
                                id="blog-search"
                                autoComplete="off"
                                placeholder="Search analyses, news, or reports..."
                                value={searchValue}
                                onChange={handleSearchChange}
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

            {/* ── Category tab strip ── */}
            <div className="relative flex items-center border-b border-zinc-100">

                {/* Scrollable tab container */}
                <div
                    ref={tabsRef}
                    className="flex items-center gap-8 overflow-x-auto no-scrollbar scroll-smooth flex-1 min-w-0 pr-4"
                >
                    <CategoryTab
                        label="All"
                        isActive={isAllActive}
                        onClick={() => selectCategory(null)}
                    />
                    {categories.map((cat) => (
                        <CategoryTab
                            key={cat.id}
                            label={cat.name}
                            isActive={cat.slug === currentCategory}
                            onClick={() => selectCategory(cat.slug)}
                        />
                    ))}
                </div>

                {/* Fade-right gradient — hidden when View All button occupies that space */}
                {!hasOverflow && (
                    <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-white to-transparent pointer-events-none" />
                )}

                {/* View All — only rendered when tabs overflow the container */}
                {hasOverflow && (
                    <div className="relative shrink-0 pl-2 border-l border-zinc-100" ref={dropdownRef}>
                        <button
                            onClick={() => setDropdownOpen((o) => !o)}
                            style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                            className="flex items-center gap-1 text-[13px] font-bold text-zinc-700 px-3 py-2 rounded-lg hover:bg-zinc-100 transition-colors whitespace-nowrap"
                        >
                            View All
                            <ChevronDown
                                size={14}
                                className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                            />
                        </button>

                        {/* Category dropdown */}
                        {dropdownOpen && (
                            <div className="absolute right-0 top-[calc(100%+6px)] z-50 w-72 bg-white rounded-2xl border border-zinc-100 shadow-2xl shadow-zinc-200/80 p-4">
                                <div className="flex items-center justify-between mb-3">
                                    <span
                                        style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
                                        className="text-[13px] font-bold text-zinc-900"
                                    >
                                        All Categories
                                    </span>
                                    <button
                                        onClick={() => setDropdownOpen(false)}
                                        className="text-zinc-400 hover:text-zinc-700 transition-colors"
                                    >
                                        <X size={14} />
                                    </button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {/* "All" pill */}
                                    <CategoryPill
                                        label="All"
                                        isActive={isAllActive}
                                        onClick={() => selectCategory(null)}
                                    />
                                    {categories.map((cat) => (
                                        <CategoryPill
                                            key={cat.id}
                                            label={cat.name}
                                            isActive={cat.slug === currentCategory}
                                            onClick={() => selectCategory(cat.slug)}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
});

// ─── Sub-components ───────────────────────────────────────────

function CategoryTab({
    label, isActive, onClick,
}: {
    label: string;
    isActive: boolean;
    onClick: () => void;
}) {
    return (
        <button
            onClick={onClick}
            style={{ fontFamily: 'var(--font-inter), sans-serif' }}
            className={`relative py-3.5 text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 ${
                isActive ? 'text-indigo-600' : 'text-zinc-400 hover:text-zinc-600'
            }`}
        >
            {label}
            {isActive && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 rounded-full" />
            )}
        </button>
    );
}

function CategoryPill({
    label, isActive, onClick,
}: {
    label: string;
    isActive: boolean;
    onClick: () => void;
}) {
    return (
        <button
            onClick={onClick}
            style={{ fontFamily: 'var(--font-inter), sans-serif' }}
            className={`px-3 py-1.5 rounded-full text-[12px] font-semibold transition-all ${
                isActive
                    ? 'bg-indigo-600 text-white'
                    : 'bg-zinc-100 text-zinc-600 hover:bg-indigo-50 hover:text-indigo-600'
            }`}
        >
            {label}
        </button>
    );
}
