import React, { memo } from 'react';

/**
 * LoadingShimmer — Skeleton loading state
 * Used across all freelance components for consistent loading UX
 */
interface ShimmerBlockProps {
    className?: string;
}

const ShimmerBlock = memo(({ className = '' }: ShimmerBlockProps) => (
    <div className={`bg-zinc-100 rounded-md animate-pulse ${className}`} />
));
ShimmerBlock.displayName = 'ShimmerBlock';

/** Stats card skeleton */
export const StatsCardSkeleton = memo(() => (
    <div className="bg-white border border-zinc-200 rounded-lg p-3.5 flex flex-col justify-between h-[100px] shadow-sm">
        <ShimmerBlock className="w-8 h-8 rounded-lg" />
        <div>
            <ShimmerBlock className="w-24 h-2.5 mb-1.5" />
            <ShimmerBlock className="w-16 h-5" />
        </div>
    </div>
));
StatsCardSkeleton.displayName = 'StatsCardSkeleton';

/** Overview card skeleton */
export const OverviewCardSkeleton = memo(() => (
    <div className="border border-zinc-200 rounded-lg p-4 bg-white shadow-sm h-full">
        <div className="flex items-center justify-between mb-4">
            <ShimmerBlock className="w-32 h-4" />
            <ShimmerBlock className="w-20 h-3" />
        </div>
        {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3 py-3">
                <ShimmerBlock className="w-9 h-9 rounded-lg" />
                <div className="flex-1">
                    <ShimmerBlock className="w-24 h-3 mb-1.5" />
                    <ShimmerBlock className="w-16 h-2.5" />
                </div>
                <ShimmerBlock className="w-16 h-3" />
            </div>
        ))}
    </div>
));
OverviewCardSkeleton.displayName = 'OverviewCardSkeleton';

/** Chart skeleton */
export const ChartSkeleton = memo(() => (
    <div className="border border-zinc-200 rounded-lg p-4 bg-white shadow-sm h-full">
        <div className="flex items-center justify-between mb-4">
            <ShimmerBlock className="w-20 h-4" />
            <ShimmerBlock className="w-16 h-3" />
        </div>
        <ShimmerBlock className="w-full h-32 rounded-lg" />
    </div>
));
ChartSkeleton.displayName = 'ChartSkeleton';

/** Pipeline skeleton */
export const PipelineSkeleton = memo(() => (
    <div className="border border-zinc-200 rounded-lg p-4 bg-white shadow-sm h-full">
        <ShimmerBlock className="w-32 h-4 mb-4" />
        {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-3 py-2.5">
                <ShimmerBlock className="w-9 h-9 rounded-lg" />
                <div className="flex-1">
                    <ShimmerBlock className="w-28 h-3 mb-1.5" />
                    <ShimmerBlock className="w-20 h-2" />
                </div>
            </div>
        ))}
    </div>
));
PipelineSkeleton.displayName = 'PipelineSkeleton';

/** Milestones skeleton */
export const MilestonesSkeleton = memo(() => (
    <div className="border border-zinc-200 rounded-lg p-4 bg-white shadow-sm h-full">
        <div className="flex items-center justify-between mb-4">
            <ShimmerBlock className="w-24 h-4" />
            <ShimmerBlock className="w-28 h-3" />
        </div>
        {[1, 2, 3].map((i) => (
            <div key={i} className="bg-zinc-50/60 rounded-lg p-3 mb-2">
                <ShimmerBlock className="w-40 h-3 mb-1.5" />
                <ShimmerBlock className="w-48 h-2" />
            </div>
        ))}
    </div>
));
MilestonesSkeleton.displayName = 'MilestonesSkeleton';

/** Full dashboard loading state */
export const DashboardLoadingSkeleton = memo(() => (
    <div className="flex-1 h-full flex flex-col overflow-hidden px-5 pb-5 pt-1">
        {/* Greeting */}
        <div className="mb-4 shrink-0">
            <ShimmerBlock className="w-56 h-6 mb-1.5" />
            <ShimmerBlock className="w-72 h-3.5" />
        </div>
        {/* Stats row */}
        <div className="grid grid-cols-4 gap-3 mb-4 shrink-0">
            {[1, 2, 3, 4].map((i) => (
                <StatsCardSkeleton key={i} />
            ))}
        </div>
        {/* Content grid */}
        <div className="flex-1 grid grid-cols-2 gap-3 min-h-0">
            <OverviewCardSkeleton />
            <ChartSkeleton />
            <PipelineSkeleton />
            <MilestonesSkeleton />
        </div>
    </div>
));
DashboardLoadingSkeleton.displayName = 'DashboardLoadingSkeleton';

/** Table row skeleton for sub-pages */
export const TableRowSkeleton = memo(() => (
    <div className="flex items-center gap-4 py-3 px-4 border-b border-zinc-100">
        <ShimmerBlock className="w-8 h-8 rounded-lg" />
        <div className="flex-1">
            <ShimmerBlock className="w-36 h-3 mb-1.5" />
            <ShimmerBlock className="w-24 h-2" />
        </div>
        <ShimmerBlock className="w-16 h-3" />
        <ShimmerBlock className="w-12 h-5 rounded-full" />
    </div>
));
TableRowSkeleton.displayName = 'TableRowSkeleton';
