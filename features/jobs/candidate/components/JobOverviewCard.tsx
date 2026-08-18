import React, { memo } from 'react';
import { MoreVertical } from 'lucide-react';
import { formatCurrency } from '@/constants/freelance.constants';

/**
 * JobOverviewCard — Shows job overview list items
 * Used in the "Job Overview" section of the dashboard
 */

const OverviewIcon = memo(() => (
    <div className="w-9 h-9 bg-zinc-100 rounded-lg flex items-center justify-center shrink-0">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#71717A" strokeWidth="2">
            <path d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
    </div>
));
OverviewIcon.displayName = 'OverviewIcon';

interface JobOverviewItemProps {
    title: string;
    subtitle: string;
    pay: number;
}

const JobOverviewItem = memo(({ title, subtitle, pay }: JobOverviewItemProps) => (
    <div className="flex items-center justify-between py-2.5 group cursor-pointer">
        <div className="flex items-center gap-3">
            <OverviewIcon />
            <div>
                <div className="text-[13px] font-semibold text-zinc-900 leading-tight">{title}</div>
                <div className="text-[11px] text-zinc-400 font-medium">{subtitle}</div>
            </div>
        </div>
        <div className="flex items-center gap-2">
            <div className="text-right">
                <div className="text-[11px] text-zinc-400 font-medium">Pay</div>
                <div className="text-[13px] font-bold text-zinc-900">{formatCurrency(pay)}</div>
            </div>
            <button className="text-zinc-300 hover:text-zinc-500 transition-colors opacity-0 group-hover:opacity-100 p-1">
                <MoreVertical size={14} />
            </button>
        </div>
    </div>
));
JobOverviewItem.displayName = 'JobOverviewItem';

interface OverviewItem {
    id: string | number;
    title: string;
    subtitle: string;
    pay: number;
}

interface JobOverviewCardProps {
    items?: OverviewItem[];
}

const JobOverviewCard = memo(({ items }: JobOverviewCardProps) => (
    <div className="border border-zinc-200 rounded-lg p-4 bg-white shadow-sm flex flex-col h-full">
        <div className="flex items-center justify-between mb-3 shrink-0">
            <h3 className="text-[15px] font-bold text-zinc-900">Job Overview</h3>
            <button className="flex items-center gap-1 text-[11px] text-zinc-500 font-medium hover:text-zinc-700 transition-colors">
                Sort by Newest
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M6 9l6 6 6-6" />
                </svg>
            </button>
        </div>
        <div className="divide-y divide-zinc-100">
            {items && items.length > 0 ? (
                items.map((item) => (
                    <JobOverviewItem
                        key={item.id}
                        title={item.title}
                        subtitle={item.subtitle}
                        pay={item.pay}
                    />
                ))
            ) : (
                <div className="py-8 text-center text-zinc-400 text-[12px]">No overview data</div>
            )}
        </div>
        <button className="text-[12px] text-indigo-600 font-semibold mt-3 hover:text-indigo-700 transition-colors flex items-center gap-1 shrink-0">
            View all Jobs
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
        </button>
    </div>
));

JobOverviewCard.displayName = 'JobOverviewCard';

export default JobOverviewCard;
