import React, { memo } from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';

/**
 * MilestonesCard — Shows upcoming/completed milestones
 * Design: Title with date selector, list of milestone items with arrow
 */

interface MilestoneItemProps {
    title: string;
    date: string;
    time: string;
    location: string;
}

const MilestoneItem = memo(({ title, date, time, location }: MilestoneItemProps) => (
    <div className="flex items-center justify-between py-3 px-4 bg-zinc-50/60 rounded-lg mb-2 group cursor-pointer hover:bg-zinc-100/80 transition-colors border border-zinc-100/50">
        <div className="flex-1 min-w-0">
            <div className="text-[13px] font-semibold text-zinc-900 leading-tight mb-0.5">{title}</div>
            <div className="text-[10px] text-zinc-400 font-medium">
                {date} · {time} | Location : {location}
            </div>
        </div>
        <ChevronRight size={14} className="text-zinc-300 group-hover:text-zinc-500 transition-colors shrink-0 ml-2" />
    </div>
));

MilestoneItem.displayName = 'MilestoneItem';

interface Milestone {
    id: string | number;
    title: string;
    date: string;
    time: string;
    location: string;
}

interface MilestonesCardProps {
    items?: Milestone[];
}

const MilestonesCard = memo(({ items }: MilestonesCardProps) => (
    <div className="border border-zinc-200 rounded-lg p-4 bg-white shadow-sm flex flex-col h-full">
        <div className="flex items-center justify-between mb-3 shrink-0">
            <h3 className="text-[15px] font-bold text-zinc-900">My Milestones</h3>
            <button className="flex items-center gap-1 text-[11px] text-zinc-500 font-medium hover:text-zinc-700 transition-colors">
                Today, 13 Dec 2025
                <ChevronDown size={10} />
            </button>
        </div>
        <div className="flex-1 flex flex-col min-h-0">
            {items?.map((item) => (
                <MilestoneItem
                    key={item.id}
                    title={item.title}
                    date={item.date}
                    time={item.time}
                    location={item.location}
                />
            ))}
        </div>
    </div>
));

MilestonesCard.displayName = 'MilestonesCard';

export default MilestonesCard;
