import React, { memo } from 'react';
import { ChevronRight } from 'lucide-react';

/**
 * FreelanceStatsCard — Compact stat display card
 * Matches the design: icon top-left, arrow top-right, label + value bottom
 */
interface FreelanceStatsCardProps {
    icon: React.ElementType;
    title: string;
    value: string | number;
}

const FreelanceStatsCard = memo(({ icon: Icon, title, value }: FreelanceStatsCardProps) => (
    <div className="bg-white border border-zinc-200 rounded-lg p-3.5 flex flex-col justify-between hover:shadow-md hover:border-zinc-300 transition-all cursor-pointer group shadow-sm min-h-[90px]">
        <div className="flex justify-between items-start w-full">
            <div className="w-8 h-8 bg-zinc-50 rounded-lg flex items-center justify-center border border-zinc-100 group-hover:bg-indigo-50 group-hover:border-indigo-100 transition-colors shrink-0">
                <Icon />
            </div>
            <div className="text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity">
                <ChevronRight size={14} className="text-zinc-400" />
            </div>
        </div>
        <div>
            <div className="text-zinc-500 text-[11px] font-medium mb-0.5">{title}</div>
            <div className="text-[22px] font-bold text-zinc-900 leading-none tracking-tight">{value}</div>
        </div>
    </div>
));

FreelanceStatsCard.displayName = 'FreelanceStatsCard';

export default FreelanceStatsCard;
