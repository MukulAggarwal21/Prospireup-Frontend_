import React, { memo } from 'react';
import { Calendar, Clock, Wallet, MapPin } from 'lucide-react';
import { formatCurrency } from '@/constants/freelance.constants';

/**
 * InterviewCard — Shows scheduled interviews for the week
 * Displays meeting details with join button
 */

interface InterviewItemData {
    id: string;
    candidateName: string;
    date: string;
    time: string;
    pay: number;
    location: string;
    platform: string;
    tags: string[];
}

interface InterviewItemProps {
    interview: InterviewItemData;
}

const GoogleMeetIcon = memo(() => (
    <div className="flex items-center gap-1 text-[11px] text-zinc-500 font-medium">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <rect x="2" y="5" width="12" height="14" rx="2" fill="#00897B" />
            <path d="M14 10l6-4v12l-6-4v-4z" fill="#00897B" />
        </svg>
        Google Meet
    </div>
));
GoogleMeetIcon.displayName = 'GoogleMeetIcon';

const InterviewItem = memo(({ interview }: InterviewItemProps) => (
    <div className="border border-zinc-100 rounded-lg p-3 hover:shadow-sm transition-shadow">
        <div className="flex items-start justify-between mb-2">
            <h4 className="text-[13px] font-semibold text-zinc-900">
                Meeting with {interview.candidateName}
            </h4>
            <GoogleMeetIcon />
        </div>
        <div className="flex flex-col gap-1.5 mb-2.5">
            <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 text-[12px] text-zinc-600 flex-1 min-w-0">
                    <Calendar className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                    <span className="truncate">{interview.date}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[12px] text-zinc-600 flex-1 min-w-0">
                    <Clock className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                    <span className="truncate">{interview.time}</span>
                </div>
            </div>
            <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 text-[12px] text-zinc-600 flex-1 min-w-0">
                    <Wallet className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                    <span className="truncate">{formatCurrency(interview.pay)}</span>
                </div>
                {interview.location && (
                    <div className="flex items-center gap-1.5 text-[12px] text-zinc-600 flex-1 min-w-0">
                        <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                        <span className="truncate">{interview.location}</span>
                    </div>
                )}
            </div>
        </div>
        <div className="flex items-center justify-between">
            <div className="flex gap-2">
                {interview.tags.map((tag) => (
                    <span
                        key={tag}
                        className="text-[11px] font-medium text-zinc-700 bg-zinc-100 px-2.5 py-1 rounded-md border border-zinc-200"
                    >
                        {tag}
                    </span>
                ))}
            </div>
            <button className="text-[11px] font-semibold text-indigo-600 bg-white border border-indigo-200 px-3 py-1.5 rounded-md hover:bg-indigo-50 transition-colors">
                Join Meeting
            </button>
        </div>
    </div>
));
InterviewItem.displayName = 'InterviewItem';

interface InterviewCardProps {
    interviews?: InterviewItemData[];
}

const InterviewCard = memo(({ interviews }: InterviewCardProps) => (
    <div className="border border-zinc-200 rounded-lg p-4 bg-white shadow-sm flex flex-col h-full">
        <div className="flex items-center justify-between mb-3 shrink-0">
            <h3 className="text-[15px] font-bold text-zinc-900">Interview This Week</h3>
            <button className="flex items-center gap-1 text-[11px] text-zinc-500 font-medium hover:text-zinc-700 transition-colors">
                Today, 13 Dec 2025
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M6 9l6 6 6-6" />
                </svg>
            </button>
        </div>
        <div className="flex-1 flex flex-col gap-2 min-h-0">
            {interviews && interviews.length > 0 ? (
                interviews.map((interview) => (
                    <InterviewItem key={interview.id} interview={interview} />
                ))
            ) : (
                <div className="py-8 text-center text-zinc-400 text-[12px]">No interviews scheduled</div>
            )}
        </div>
        <button className="text-[12px] text-indigo-600 font-semibold mt-3 hover:text-indigo-700 transition-colors text-center shrink-0">
            View All
        </button>
    </div>
));

InterviewCard.displayName = 'InterviewCard';

export default InterviewCard;
