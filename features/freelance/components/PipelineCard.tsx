import React, { memo } from 'react';
import { ChevronRight, FileText, Wallet, Clock, CreditCard } from 'lucide-react';
import { formatCurrency, PIPELINE_COLORS } from '@/constants/freelance.constants';

/**
 * PipelineCard — Shows pipeline status items
 * Displays: Total Contract, Total Paid, Pending Approval, Payment Pending
 */

const PIPELINE_ICONS = {
    contract: FileText,
    paid: Wallet,
    pending: Clock,
    payment: CreditCard,
};

const PIPELINE_BG_COLORS = {
    contract: 'bg-indigo-50',
    paid: 'bg-amber-50',
    pending: 'bg-blue-50',
    payment: 'bg-zinc-100',
};

const PIPELINE_ICON_COLORS = {
    contract: 'text-indigo-500',
    paid: 'text-amber-500',
    pending: 'text-blue-500',
    payment: 'text-zinc-500',
};

interface PipelineItemProps {
    label: string;
    projectCount: number;
    amount: number;
    iconType: keyof typeof PIPELINE_ICONS;
}

const PipelineItem = memo(({ label, projectCount, amount, iconType }: PipelineItemProps) => {
    const IconComponent = PIPELINE_ICONS[iconType] || FileText;
    const bgColor = PIPELINE_BG_COLORS[iconType as keyof typeof PIPELINE_BG_COLORS] || 'bg-zinc-100';
    const iconColor = PIPELINE_ICON_COLORS[iconType as keyof typeof PIPELINE_ICON_COLORS] || 'text-zinc-500';

    return (
        <div className="flex items-center gap-3 py-2.5 px-1 group cursor-pointer hover:bg-zinc-50/50 rounded-lg transition-colors">
            <div className={`w-9 h-9 ${bgColor} rounded-lg flex items-center justify-center shrink-0`}>
                <IconComponent size={16} className={iconColor} />
            </div>
            <div className="flex-1 min-w-0">
                <div className="text-[12px] font-semibold text-zinc-900 leading-tight">{label}</div>
                <div className="flex items-center gap-3 mt-0.5">
                    <span className="flex items-center gap-1 text-[10px] text-zinc-400 font-medium">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        0{projectCount} Projects
                    </span>
                    <span className="flex items-center gap-1 text-[10px] text-zinc-400 font-medium">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <circle cx="12" cy="12" r="10" />
                            <path d="M12 6v6l4 2" />
                        </svg>
                        {formatCurrency(amount)}
                    </span>
                </div>
            </div>
            <ChevronRight size={14} className="text-zinc-300 group-hover:text-zinc-500 transition-colors shrink-0" />
        </div>
    );
});

PipelineItem.displayName = 'PipelineItem';

interface PipelineItemData {
    id: string | number;
    label: string;
    projectCount: number;
    amount: number;
    iconType: 'contract' | 'paid' | 'pending' | 'payment';
}

interface PipelineCardProps {
    items?: PipelineItemData[];
}

const PipelineCard = memo(({ items }: PipelineCardProps) => (
    <div className="border border-zinc-200 rounded-lg p-4 bg-white shadow-sm flex flex-col h-full">
        <h3 className="text-[15px] font-bold text-zinc-900 mb-2 shrink-0">Freelance Pipeline</h3>
        <div className="flex-1 flex flex-col justify-between min-h-0">
            {items?.map((item) => (
                <PipelineItem
                    key={item.id}
                    label={item.label}
                    projectCount={item.projectCount}
                    amount={item.amount}
                    iconType={item.iconType}
                />
            ))}
        </div>
    </div>
));

PipelineCard.displayName = 'PipelineCard';

export default PipelineCard;
