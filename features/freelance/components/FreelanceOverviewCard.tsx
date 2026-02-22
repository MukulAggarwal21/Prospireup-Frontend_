import React, { memo } from 'react';
import { MoreVertical } from 'lucide-react';
import { formatCurrency } from '@/constants/freelance.constants';

/**
 * FreelanceOverviewCard — Shows company/pay list items
 * Used in the "Freelance Overview" section of the dashboard
 */

const OverviewIcon = memo(() => (
    <div className="w-9 h-9 bg-zinc-100 rounded-lg flex items-center justify-center shrink-0">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#71717A" strokeWidth="2">
            <path d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
        </svg>
    </div>
));
OverviewIcon.displayName = 'OverviewIcon';

interface FreelanceOverviewItemProps {
    company: string;
    category: string;
    pay: number;
}

const FreelanceOverviewItem = memo(({ company, category, pay }: FreelanceOverviewItemProps) => (
    <div className="flex items-center justify-between py-2.5 group cursor-pointer">
        <div className="flex items-center gap-3">
            <OverviewIcon />
            <div>
                <div className="text-[13px] font-semibold text-zinc-900 leading-tight">{company}</div>
                <div className="text-[11px] text-zinc-400 font-medium">{category}</div>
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

FreelanceOverviewItem.displayName = 'FreelanceOverviewItem';

interface OverviewItem {
    id: string | number;
    company: string;
    category: string;
    pay: number;
}

interface FreelanceOverviewCardProps {
    items?: OverviewItem[];
}

const FreelanceOverviewCard = memo(({ items }: FreelanceOverviewCardProps) => (
    <div className="border border-zinc-200 rounded-lg p-4 bg-white shadow-sm flex flex-col h-full">
        <div className="flex items-center justify-between mb-3 shrink-0">
            <h3 className="text-[15px] font-bold text-zinc-900">Freelance Overview</h3>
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
                    <FreelanceOverviewItem
                        key={item.id}
                        company={item.company}
                        category={item.category}
                        pay={item.pay}
                    />
                ))
            ) : (
                <div className="py-8 text-center text-zinc-400 text-[12px]">No overview data</div>
            )}
        </div>
        <button className="text-[12px] text-indigo-600 font-semibold mt-3 hover:text-indigo-700 transition-colors flex items-center gap-1 shrink-0">
            View all Freelancer
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
        </button>
    </div>
));

FreelanceOverviewCard.displayName = 'FreelanceOverviewCard';

export default FreelanceOverviewCard;
