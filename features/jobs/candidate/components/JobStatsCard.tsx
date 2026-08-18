import React, { memo } from 'react';
import { formatCurrency } from '@/constants/freelance.constants';

/**
 * JobStatsCard — Reusable stat card for the Job Dashboard
 * Displays icon, title, and numeric value
 */

interface JobStatsCardProps {
    icon: React.ElementType;
    title: string;
    value: string | number;
}

const JobStatsCard = memo(({ icon: Icon, title, value }: JobStatsCardProps) => (
    <div className="bg-white border border-zinc-100 rounded-md p-3.5 flex flex-col justify-between hover:shadow-md hover:border-zinc-200 transition-all cursor-pointer group shadow-sm min-h-[90px]">
        <div className="flex justify-between items-start w-full">
            <div className="w-8 h-8 bg-zinc-50 rounded-lg flex items-center justify-center border border-zinc-100 group-hover:bg-indigo-50 group-hover:border-indigo-100 transition-colors shrink-0">
                <Icon />
            </div>
            <div className="text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
            </div>
        </div>
        <div>
            <div className="text-zinc-500 text-[11px] font-medium mb-0.5">{title}</div>
            <div className="text-[22px] font-bold text-zinc-900 leading-none tracking-tight">{value}</div>
        </div>
    </div>
));

JobStatsCard.displayName = 'JobStatsCard';

export default JobStatsCard;
