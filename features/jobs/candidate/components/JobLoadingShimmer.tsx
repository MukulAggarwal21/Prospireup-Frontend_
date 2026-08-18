/**
 * JobDashboardLoadingSkeleton — Loading shimmer for the Job Dashboard
 * Shows placeholder cards while data is being fetched
 */

import React from 'react';

const ShimmerBlock = ({ className }: { className: string }) => (
    <div className={`bg-zinc-100 rounded animate-pulse ${className}`} />
);

export const JobDashboardLoadingSkeleton = () => (
    <div className="flex-1 px-5 pb-6 pt-4 overflow-y-auto no-scrollbar">
        {/* Greeting shimmer */}
        <div className="flex items-start justify-between mb-4">
            <div>
                <ShimmerBlock className="h-6 w-48 mb-2" />
                <ShimmerBlock className="h-4 w-72" />
            </div>
            <ShimmerBlock className="h-9 w-36 rounded-lg" />
        </div>

        {/* Stats row shimmer */}
        <div className="grid grid-cols-4 gap-3 mb-4">
            {[1, 2, 3, 4].map((i) => (
                <div key={i} className="border border-zinc-100 rounded-md p-3.5 h-[110px] flex flex-col justify-between">
                    <ShimmerBlock className="h-8 w-8 rounded-lg" />
                    <div>
                        <ShimmerBlock className="h-3 w-20 mb-1" />
                        <ShimmerBlock className="h-6 w-16" />
                    </div>
                </div>
            ))}
        </div>

        {/* Row 2 shimmer */}
        <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="border border-zinc-100 rounded-lg p-4 min-h-[260px]">
                <ShimmerBlock className="h-4 w-32 mb-4" />
                {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center gap-3 py-2.5">
                        <ShimmerBlock className="h-9 w-9 rounded-lg" />
                        <div className="flex-1">
                            <ShimmerBlock className="h-3 w-24 mb-1" />
                            <ShimmerBlock className="h-2 w-16" />
                        </div>
                        <ShimmerBlock className="h-4 w-16" />
                    </div>
                ))}
            </div>
            <div className="border border-zinc-100 rounded-lg p-4 min-h-[260px]">
                <ShimmerBlock className="h-4 w-32 mb-4" />
                <ShimmerBlock className="h-[180px] w-full rounded" />
            </div>
        </div>

        {/* Row 3 shimmer */}
        <div className="grid grid-cols-2 gap-3">
            {[1, 2].map((i) => (
                <div key={i} className="border border-zinc-100 rounded-lg p-4 min-h-[260px]">
                    <ShimmerBlock className="h-4 w-32 mb-4" />
                    {[1, 2, 3].map((j) => (
                        <div key={j} className="flex items-center gap-3 py-2.5">
                            <ShimmerBlock className="h-9 w-9 rounded-lg" />
                            <div className="flex-1">
                                <ShimmerBlock className="h-3 w-32 mb-1" />
                                <ShimmerBlock className="h-2 w-20" />
                            </div>
                        </div>
                    ))}
                </div>
            ))}
        </div>
    </div>
);

export default JobDashboardLoadingSkeleton;
