import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Clock } from 'lucide-react';
import type { Blog } from '@/features/blog/types/blog.types';

// ─── Blog Card (Modern Redesign) ─────────────────────────────

interface BlogCardProps {
    blog: Blog;
}

export function BlogCard({ blog }: BlogCardProps) {
    return (
        <Link
            href={`/dashboard/blogs/${blog.slug}`}
            className="group relative flex flex-col bg-white rounded-[12px] overflow-hidden border border-zinc-100 hover:border-indigo-100 transition-all duration-300 hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.06)] hover:-translate-y-1"
        >
            {/* Image Container */}
            <div className="relative w-full aspect-[16/10] overflow-hidden">
                <Image
                    src={blog.featuredImage}
                    alt={blog.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    priority={false}
                />

                {/* Gradient Overlay for legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Floating Badges */}
                <div className="absolute top-3 left-3 flex gap-2">
                    <span
                        style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
                        className="px-2.5 py-1 bg-white/80 backdrop-blur-md rounded-full text-[10px] font-bold text-zinc-800 uppercase tracking-wider shadow-sm border border-white/20"
                    >
                        {blog.category.replace('-', ' ')}
                    </span>
                </div>

                {/* Read time badge */}
                <div className="absolute bottom-3 right-3 flex items-center gap-1.5 px-2 py-1 bg-black/40 backdrop-blur-md rounded-lg text-[10px] font-medium text-white border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <Clock size={10} strokeWidth={2.5} />
                    <span>5 min read</span>
                </div>
            </div>

            {/* Content Area */}
            <div className="p-5 flex flex-col flex-1">
                {/* Meta: Author + Date */}
                <div className="flex items-center gap-2 mb-3">
                    <div className="w-5 h-5 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center overflow-hidden">
                        <span className="text-[10px] font-bold text-indigo-600">{blog.author.name.charAt(0)}</span>
                    </div>
                    <span className="text-[11px] font-medium text-zinc-400">
                        {blog.author.name} • {blog.timeAgo}
                    </span>
                </div>

                {/* Title */}
                <h3
                    style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
                    className="text-[17px] font-bold text-zinc-900 leading-[1.3] mb-3 group-hover:text-indigo-600 transition-colors line-clamp-2"
                >
                    {blog.title}
                </h3>

                {/* Excerpt */}
                <p
                    style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                    className="text-[13px] text-zinc-500 leading-relaxed line-clamp-2 mb-4 flex-1"
                >
                    {blog.excerpt}
                </p>

                {/* Bottom Row */}
                <div className=" border-t border-zinc-50 flex items-center justify-between">

                    {/* <div className="pt-4 mt-auto border-t border-zinc-50 flex items-center justify-between"> */}
                    <span className="text-[12px] font-bold text-zinc-900 group-hover:text-indigo-600 transition-colors inline-flex items-center gap-1">
                        Read Article
                        <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                </div>
            </div>
        </Link>
    );
}

// ─── Skeleton Loader (Modern Redesign) ────────────────────────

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
                <div className="pt-4 mt-2 border-t border-zinc-50">
                    <div className="h-3 bg-zinc-100 rounded-full w-20" />
                </div>
            </div>
        </div>
    );
}
