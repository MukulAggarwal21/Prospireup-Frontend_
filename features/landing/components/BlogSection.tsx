import React from 'react';
import { ArrowRight } from 'lucide-react';

interface BlogSectionProps {
    onJoinClick?: () => void;
}

/**
 * BlogSection — Responsive Strategy:
 * - Blog grid: 1-col (mobile), 3-col (md+).
 * - Header: stacks on mobile (Read All button hidden until md+).
 * - Hero CTA text ("ProspireUp"): scaled font-size to prevent overflow
 *   on narrow screens using breakpoint-aware text sizes.
 * - Section padding reduced on mobile.
 */
export default function BlogSection({ onJoinClick }: BlogSectionProps) {
    const blogPosts = [
        {
            image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop",
            title: "The Future of Fintech in India",
            category: "Analysis",
            daysAgo: "4 Days Ago",
        },
        {
            image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop",
            title: "Navigating Tax Season as a Freelancer",
            category: "Guide",
            daysAgo: "2 Days Ago",
        },
        {
            image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&h=400&fit=crop",
            title: "Top 5 Investment Strategies for Professionals",
            category: "Strategy",
            daysAgo: "3 Days Ago",
        }
    ];

    return (
        <>
            {/* Blog Grid Section */}
            <section className="bg-slate-50 py-20 sm:py-24 px-4 sm:px-6 md:px-12 border-t border-slate-200">
                <div className="max-w-[1800px] mx-auto">
                    {/* Header */}
                    <div className="flex items-end justify-between mb-10 sm:mb-16 gap-4">
                        <div>
                            <span className="text-[#3b82f6] uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Insights</span>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-slate-900">The Prospire Journal.</h2>
                        </div>
                        <button className="hidden md:flex items-center gap-2 text-slate-900 hover:text-[#3b82f6] transition-colors uppercase tracking-widest text-xs font-bold whitespace-nowrap">
                            Read All Articles <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Blog Cards Grid: 1-col on mobile, 3-col on md+ */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                        {blogPosts.map((post, index) => (
                            <div key={index} className="group cursor-pointer">
                                {/* Image Wrapper */}
                                <div className="relative overflow-hidden aspect-[4/3] mb-5 sm:mb-6">
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur-md px-3 py-1 shadow-md">
                                        <span className="text-slate-900 text-[10px] font-bold uppercase tracking-widest">{post.category}</span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="border-l border-slate-200 pl-5 sm:pl-6 group-hover:border-[#3b82f6] transition-colors duration-300">
                                    <div className="flex items-center gap-3 sm:gap-4 text-xs text-slate-500 mb-2 uppercase tracking-widest flex-wrap">
                                        <span>{post.daysAgo}</span>
                                        <span>•</span>
                                        <span>ProspireUp Team</span>
                                    </div>
                                    <h3 className="text-xl sm:text-2xl font-serif text-slate-900 leading-tight group-hover:text-[#3b82f6] transition-colors">
                                        {post.title}
                                    </h3>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Mobile-only "Read All" button */}
                    <div className="mt-10 flex md:hidden">
                        <button className="flex items-center gap-2 text-slate-900 hover:text-[#3b82f6] transition-colors uppercase tracking-widest text-xs font-bold">
                            Read All Articles <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </section>

            {/* Full-page CTA Section */}
            <section className="min-h-[60vh] sm:min-h-[80vh] flex flex-col justify-center items-center bg-white relative overflow-hidden px-4 sm:px-6 py-20">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#3b82f61a,transparent_70%)]" />

                {/* Large watermark text — clamp size to prevent overflow */}
                <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] font-serif text-center leading-none text-slate-300 mix-blend-multiply opacity-50 select-none pointer-events-none w-full">
                    ProspireUp
                </h2>

                <div className="z-10 text-center mt-[-1.5rem] sm:mt-[-2rem] md:mt-[-4rem]">
                    <p className="text-lg sm:text-xl md:text-2xl text-slate-500 mb-8 sm:mb-10 font-light">Ready to elevate your standards?</p>
                    <button
                        onClick={onJoinClick}
                        className="bg-slate-900 text-white px-8 sm:px-12 py-4 sm:py-5 rounded-full text-base sm:text-lg font-bold uppercase tracking-widest hover:scale-105 transition-transform duration-300 shadow-xl"
                    >
                        Join the Exclusive
                    </button>
                </div>
            </section>
        </>
    );
}