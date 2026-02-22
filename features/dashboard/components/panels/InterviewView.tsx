import React from 'react';
import { useState } from 'react';
import { Calendar, Clock, ChevronRight } from 'lucide-react';

const MeetingItem = () => (
    <div className="border border-zinc-200 rounded-lg p-3 hover:shadow-md transition-all bg-white relative group cursor-pointer flex-1 flex flex-col justify-center min-h-[140px] md:min-h-0">
        {/* Top Row: Title and Chevron */}
        <div className="flex justify-between items-start mb-2">
            <h3 className="text-[14px] font-bold text-zinc-900 leading-tight">Meeting with Jolie Jolie</h3>
            <div className="text-zinc-300 group-hover:text-zinc-600 transition-colors transform scale-90">
                <ChevronRight size={14} />
            </div>
        </div>

        {/* Info Row: Date, Time, Price */}
        <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-[11px] text-zinc-500 mb-1.5">
            <div className="flex items-center gap-1.5">
                <Calendar size={14} />
                <span className="font-semibold text-zinc-700">15th Nov, 2025</span>
            </div>
            <div className="flex items-center gap-1.5">
                <Clock size={14} />
                <span className="font-semibold text-zinc-700">9-9:30 AM (UTC)</span>
            </div>
            <div className="font-bold text-zinc-900 text-[13px] ml-auto">₹ 12,000</div>
        </div>

        {/* Bottom Row: Avatars, Tag, Button */}
        <div className="flex flex-wrap items-center justify-between mt-auto gap-2">
            <div className="flex items-center gap-2">
                {/* Avatars */}
                <div className="flex items-center -space-x-1.5">
                    {[1, 2, 3, 4].map(i => (
                        <img key={i} src={`https://i.pravatar.cc/100?img=${i}`} alt="avatar" className="w-6 h-6 rounded-full border-2 border-white ring-1 ring-zinc-50" />
                    ))}
                    <div className="w-6 h-6 rounded-full border-2 border-white bg-blue-600 text-white flex items-center justify-center text-[9px] font-bold shadow-sm">
                        +2
                    </div>
                </div>

                {/* Tag */}
                <div className="px-2 py-0.5 border border-zinc-200 rounded-md text-[10px] font-semibold text-zinc-600 bg-zinc-50">
                    Taxation
                </div>
            </div>

            {/* Join Button */}
            <button className="px-3 py-1 border border-indigo-600 text-indigo-700 rounded-lg text-[11px] font-semibold hover:bg-indigo-50 transition-colors">
                Join Meeting
            </button>
        </div>
    </div>
);

const InterviewView = () => {
    return (
        <div className="flex flex-col gap-2 md:gap-1 flex-1 min-h-0 h-full overflow-y-auto xl:overflow-visible pr-1">
            {/* Using a predefined height or flex-1 to fill space. 
                The parent container manages the height. 
                We'll add a scroll container if needed or keep it fit.
             */}
            <MeetingItem />
            <MeetingItem />
            <MeetingItem />

            <div className="mt-auto pt-2 text-center shrink-0">
                <button className="text-[11px] font-medium text-blue-600 hover:text-blue-700 hover:underline">View In Detail</button>
            </div>
        </div>
    );
};

export default InterviewView;
