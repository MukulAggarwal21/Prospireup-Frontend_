import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Menu, Bell, Layout } from 'lucide-react';
import { fetchBlogBySlug, fetchRelatedBlogs, fetchAllSlugs } from '@/features/blog/api/blog.api';
import { ScrollToTop } from '@/features/blog/components/ScrollToTop';
import { BlogCard } from '@/features/blog/components/BlogCard';
import type { Blog } from '@/features/blog/types/blog.types';

// ─── Static Generation ───────────────────────────────────────

export async function generateStaticParams() {
    const slugs = await fetchAllSlugs();
    return slugs.map((slug) => ({ slug }));
}

export const revalidate = 3600;

// ─── Dynamic Metadata ────────────────────────────────────────

interface PageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const res = await fetchBlogBySlug(slug);
    if (!res.success) return { title: 'Blog | ProspireUp' };
    const blog = res.data;
    return {
        title: `${blog.title} | ProspireUp Blog`,
        description: blog.excerpt,
        openGraph: {
            title: blog.title,
            description: blog.excerpt,
            images: [{ url: blog.featuredImage, width: 800, height: 480 }],
        },
    };
}

// ─── Page ────────────────────────────────────────────────────

export default async function BlogDetailPage({ params }: PageProps) {
    const { slug } = await params;

    const blogRes = await fetchBlogBySlug(slug);
    if (!blogRes.success) notFound();
    const blog = blogRes.data;

    const relatedRes = await fetchRelatedBlogs(slug, blog.category, 3);
    const related = relatedRes.success ? relatedRes.data : [];

    // Format date exactly as design: "Monday  May 20"
    const dateStr = new Date(blog.publishedAt).toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
    });

    return (
        <div className="flex flex-col flex-1 h-full min-h-0 bg-white overflow-hidden">

            {/* ── TopBar ── */}
            <TopBar blogTitle={blog.title} />

            {/* ── Scrollable area ── */}
            <div id="blog-detail-scroll" className="flex-1 overflow-y-auto no-scrollbar scroll-smooth">

                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-50/40 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute top-1/2 left-0 -translate-x-1/2 w-[300px] h-[600px] bg-blue-50/20 rounded-full blur-[100px] pointer-events-none" />

                <article className="relative max-w-5xl mx-auto px-6 md:px-12 pt-10 pb-20">

                    {/* ── Hero Image Section ── */}
                    <div className="relative w-full rounded-[32px] overflow-hidden bg-zinc-100 mb-10 shadow-2xl shadow-zinc-200/50"
                        style={{ aspectRatio: '21/8' }}
                    >
                        <Image
                            src={blog.featuredImage}
                            alt={blog.title}
                            fill
                            sizes="(max-width: 1280px) 100vw, 1200px"
                            className="object-cover"
                            priority
                        />
                        {/* Dramatic Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

                        {/* Category Badge */}
                        <div className="absolute top-6 left-6">
                            <span
                                style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
                                className="px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-full text-[12px] font-bold text-zinc-900 uppercase tracking-widest shadow-lg"
                            >
                                {blog.category.replace('-', ' ')}
                            </span>
                        </div>
                    </div>

                    {/* ── Header Content ── */}
                    <div className="flex flex-col mb-12">
                        {/* Author/Date Row */}
                        <div className="flex items-center gap-4 mb-6" style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-[12px] font-bold">
                                    {blog.author.name.charAt(0)}
                                </div>
                                <span className="text-[14px] font-bold text-zinc-900">{blog.author.name}</span>
                            </div>
                            <div className="w-1 h-1 rounded-full bg-zinc-300" />
                            <span className="text-[14px] font-medium text-zinc-400">{dateStr}</span>
                            <div className="w-1 h-1 rounded-full bg-zinc-300" />
                            <span className="text-[14px] font-medium text-zinc-400">5 min read</span>
                        </div>

                        {/* Main Title */}
                        <h1
                            style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
                            className="text-[40px] md:text-[54px] font-extrabold text-zinc-900 leading-[1.1] tracking-tight"
                        >
                            {blog.title}
                        </h1>
                    </div>

                    {/* ── Article Body ── */}
                    <div
                        style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                        className="prose-blog max-w-none text-zinc-600 mb-20"
                        dangerouslySetInnerHTML={{ __html: blog.content }}
                    />

                    {/* ── Related Articles ── */}
                    <div className="border-t border-zinc-100 pt-16">
                        <div className="flex items-center justify-between mb-10">
                            <h2 className="text-[24px] font-bold text-zinc-900" style={{ fontFamily: 'var(--font-outfit), sans-serif' }}>
                                Keep Reading
                            </h2>
                            <Link href="/dashboard/blogs" className="text-[14px] font-bold text-indigo-600 hover:text-indigo-700 transition-colors">
                                View all insights
                            </Link>
                        </div>

                        {related.length > 0 && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                {related.map((r) => (
                                    <BlogCard key={r.id} blog={r} />
                                ))}
                            </div>
                        )}
                    </div>
                </article>

                {/* ── Minimalist Footer ── */}
                <footer className="border-t border-zinc-100 bg-zinc-50/50">
                    <div className="max-w-5xl mx-auto px-6 md:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
                        <p
                            style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                            className="text-[13px] font-medium text-zinc-400"
                        >
                            © 2025 ProspireUp. Intelligence for the Future.
                        </p>
                        <div className="flex items-center gap-4">
                            <SocialIcon href="#" label="Instagram">
                                <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4c0 3.2-2.6 5.8-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8C2 4.6 4.6 2 7.8 2zm-.2 2A3.6 3.6 0 004 7.6v8.8A3.6 3.6 0 007.6 20h8.8a3.6 3.6 0 003.6-3.6V7.6A3.6 3.6 0 0016.4 4H7.6zm9.65 1.5a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5zM12 7a5 5 0 110 10A5 5 0 0112 7zm0 2a3 3 0 100 6 3 3 0 000-6z" />
                            </SocialIcon>
                            <SocialIcon href="#" label="Twitter">
                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                            </SocialIcon>
                            <SocialIcon href="#" label="LinkedIn">
                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                            </SocialIcon>
                        </div>
                    </div>
                </footer>

                {/* Extra bottom breathing room */}
                <div className="h-6" />
            </div>

            {/* Floating scroll-to-top */}
            <ScrollToTop />
        </div>
    );
}


// ─── Social Icon Button ───────────────────────────────────────

function SocialIcon({
    href,
    label,
    children,
}: {
    href: string;
    label: string;
    children: React.ReactNode;
}) {
    return (
        <a
            href={href}
            aria-label={label}
            className="w-8 h-8 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-500 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
        >
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                {children}
            </svg>
        </a>
    );
}

// ─── TopBar ──────────────────────────────────────────────────

function TopBar({ blogTitle }: { blogTitle: string }) {
    return (
        <div className="relative h-[54px] flex items-center justify-between px-4 md:px-6 shrink-0 bg-white z-20 border-b border-zinc-100">
            <div className="flex items-center gap-3 min-w-0">
                <div className="xl:cursor-default cursor-pointer xl:pointer-events-none text-zinc-400">
                    <Menu size={18} />
                </div>
                {/* Book icon */}
                <svg className="w-4 h-4 text-zinc-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <div className="flex items-center gap-1.5 min-w-0" style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
                    <Link
                        href="/dashboard/blogs"
                        className="text-[13px] text-zinc-400 font-medium hover:text-zinc-700 transition-colors whitespace-nowrap"
                    >
                        Blog
                    </Link>
                    <svg className="w-3 h-3 text-zinc-300 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                    <span
                        className="text-[13px] font-semibold text-zinc-700 truncate"
                        style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
                    >
                        {blogTitle}
                    </span>
                </div>
            </div>
            <div className="flex items-center gap-4 shrink-0">
                <div className="relative cursor-pointer">
                    <Bell size={18} className="text-zinc-400" />
                    <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-red-500 rounded-full border border-white translate-x-0.5 -translate-y-0.5" />
                </div>
                <Layout size={18} className="text-zinc-400 cursor-pointer" />
            </div>
        </div>
    );
}
