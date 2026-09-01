import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Clock, Eye } from 'lucide-react';
import type { BlogPost } from '@/features/blog/types/blog.types';

// ─── Helpers ──────────────────────────────────────────────────

function formatTimeAgo(isoDate: string): string {
    const diffMs  = Date.now() - new Date(isoDate).getTime();
    const mins    = Math.floor(diffMs / 60_000);
    if (mins < 60)  return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24)   return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    if (days < 30)  return `${days}d ago`;
    return new Date(isoDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// ─── Blog Card ────────────────────────────────────────────────

interface BlogCardProps {
    blog: BlogPost;
}

export function BlogCard({ blog }: BlogCardProps) {
    const authorName   = `${blog.authorSnapshot.firstName} ${blog.authorSnapshot.lastName}`.trim();
    const categoryName = blog.category?.name ?? '';
    const timeAgo      = formatTimeAgo(blog.publishedAt);

    return (
        <Link
            href={`/dashboard/blogs/${blog.slug}`}
            className="group relative flex flex-col bg-white rounded-[12px] overflow-hidden border border-zinc-100 hover:border-indigo-100 transition-all duration-300 hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.06)] hover:-translate-y-1"
        >
            {/* ── Image ── */}
            <div className="relative w-full aspect-[16/10] overflow-hidden bg-gradient-to-br from-indigo-50 to-blue-50">
                {blog.coverImageUrl ? (
                    <Image
                        src={blog.coverImageUrl}
                        alt={blog.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                ) : (
                    /* Graceful placeholder when no cover image */
                    <div className="absolute inset-0 flex items-center justify-center">
                        <svg
                            className="w-10 h-10 text-indigo-200"
                            fill="none" viewBox="0 0 24 24"
                            stroke="currentColor" strokeWidth={1.5}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round"
                                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                            />
                        </svg>
                    </div>
                )}

                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Category badge */}
                {categoryName && (
                    <div className="absolute top-3 left-3">
                        <span
                            style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
                            className="px-2.5 py-1 bg-white/80 backdrop-blur-md rounded-full text-[10px] font-bold text-zinc-800 uppercase tracking-wider shadow-sm border border-white/20"
                        >
                            {categoryName}
                        </span>
                    </div>
                )}

                {/* Read-time & view count badge (appears on hover) */}
                <div className="absolute bottom-3 right-3 flex items-center gap-2 px-2.5 py-1 bg-black/60 backdrop-blur-md rounded-lg text-[10px] font-medium text-white border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <div className="flex items-center gap-1">
                        <Clock size={10} strokeWidth={2.5} />
                        <span>{blog.readTimeMinutes} min</span>
                    </div>
                    <span className="text-white/40">•</span>
                    <div className="flex items-center gap-1">
                        <Eye size={11} strokeWidth={2.5} />
                        <span>{(blog.viewCount ?? 0).toLocaleString()}</span>
                    </div>
                </div>
            </div>

            {/* ── Content ── */}
            <div className="p-5 flex flex-col flex-1">
                {/* Author + time + views */}
                <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2 min-w-0">
                        <div className="w-5 h-5 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
                            <span className="text-[10px] font-bold text-indigo-600">
                                {authorName.charAt(0).toUpperCase()}
                            </span>
                        </div>
                        <span className="text-[11px] font-medium text-zinc-400 truncate">
                            {authorName} &bull; {timeAgo}
                        </span>
                    </div>
                    <span className="text-[11px] font-medium text-zinc-400 shrink-0 flex items-center gap-1">
                        <Eye size={12} className="text-zinc-400" />
                        {(blog.viewCount ?? 0).toLocaleString()}
                    </span>
                </div>

                {/* Title */}
                <h3
                    style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
                    className="text-[17px] font-bold text-zinc-900 leading-[1.3] mb-3 group-hover:text-indigo-600 transition-colors line-clamp-2"
                >
                    {blog.title}
                </h3>

                {/* Subtitle */}
                {blog.subtitle && (
                    <p
                        style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                        className="text-[13px] text-zinc-500 leading-relaxed line-clamp-2 mb-4 flex-1"
                    >
                        {blog.subtitle}
                    </p>
                )}

                {/* CTA row */}
                <div className="border-t border-zinc-50 pt-3 flex items-center justify-between">
                    <span className="text-[12px] font-bold text-zinc-900 group-hover:text-indigo-600 transition-colors inline-flex items-center gap-1">
                        Read Article
                        <ArrowUpRight
                            size={14}
                            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                    </span>
                </div>
            </div>
        </Link>
    );
}

// ─── Skeleton ─────────────────────────────────────────────────

export function BlogCardSkeleton() {
    return (
        <div className="flex flex-col bg-white rounded-[24px] overflow-hidden border border-zinc-50 animate-pulse">
            <div className="relative w-full aspect-[16/10] bg-zinc-100" />
            <div className="p-5 flex flex-col gap-3">
                <div className="flex gap-2 items-center">
                    <div className="w-5 h-5 rounded-full bg-zinc-100" />
                    <div className="h-2.5 bg-zinc-100 rounded-full w-24" />
                </div>
                <div className="h-4 bg-zinc-100 rounded-full w-full mt-1" />
                <div className="h-4 bg-zinc-100 rounded-full w-3/4" />
                <div className="h-3 bg-zinc-50 rounded-full w-full mt-2" />
                <div className="h-3 bg-zinc-50 rounded-full w-5/6" />
                <div className="pt-3 mt-2 border-t border-zinc-50">
                    <div className="h-3 bg-zinc-100 rounded-full w-20" />
                </div>
            </div>
        </div>
    );
}
