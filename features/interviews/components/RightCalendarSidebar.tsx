
import React, { useState } from 'react';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/style.css';
import { ChevronRight, MoreVertical, ChevronLeft } from 'lucide-react';

interface UpcomingMeetingItemProps {
    title: string;
    due: string;
    names: string[];
    avatarColors: string[];
}

const UpcomingMeetingItem = ({ title, due, names, avatarColors }: UpcomingMeetingItemProps) => (
    <div className="bg-[#F9FAFB] rounded-xl p-4 mb-3 border border-transparent hover:border-zinc-200 transition-colors">
        <div className="flex justify-between items-start mb-1">
            <h4 className="text-[13px] font-bold text-zinc-900">{title}</h4>
            <ChevronRight size={14} className="text-zinc-400" />
        </div>
        <p className="text-[11px] text-zinc-500 mb-3">Due : {due}</p>
        <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
                {names.map((_, i) => (
                    <div
                        key={i}
                        className={`w-6 h-6 rounded-full border border-white flex items-center justify-center text-[8px] font-bold ${avatarColors[i] || 'bg-gray-200'}`}
                    >
                        {/* Placeholder avatar */}
                        <img src={`https://i.pravatar.cc/150?u=${names[i]}`} className="w-full h-full rounded-full" alt="" />
                    </div>
                ))}
            </div>
            <span className="text-[11px] text-zinc-500 font-medium">With <span className="text-emerald-500">{names.join(', ')}</span></span>
        </div>
    </div>
);

const RightCalendarSidebar = () => {
    const [date, setDate] = useState(new Date(2025, 3, 6)); // April 6, 2025

    return (
        <div className="w-[340px] h-full bg-white border-l border-zinc-100 flex flex-col overflow-y-auto no-scrollbar pt-[14px] pb-6 px-6 z-30 font-['Montserrat',sans-serif] shadow-xl xl:shadow-none">

            <h3 className="text-[16px] font-bold text-zinc-900 mb-6">Meeting Date are here!</h3>

            {/* Calendar Wrapper */}
            <div className="mb-8 flex justify-center w-full">
                <style>{`
                    .rdp { --rdp-cell-size: 32px; --rdp-accent-color: #2F65E4; margin: 0; }
                    .rdp-button:hover:not([disabled]):not(.rdp-day_selected) { background-color: #F3F4F6; }
                    .rdp-day_selected { background-color: #bfdbfe; color: #1e3a8a; font-weight: bold; border-radius: 50%; }
                    .rdp-day_today { font-weight: bold; color: #2F65E4; }
                    .rdp-nav_button { color: #6b7280; }
                    .rdp-caption_label { font-size: 14px; font-weight: 600; color: #111827; }
                    .rdp-head_cell { font-size: 11px; font-weight: 600; color: #6b7280; text-transform: uppercase; }
                    .rdp-day { font-size: 13px; color: #374151; }
                `}</style>
                <DayPicker
                    mode="single"
                    required
                    selected={date}
                    onSelect={setDate}
                    showOutsideDays
                    className="border-none w-full"
                    modifiersClassNames={{
                        selected: 'bg-blue-100 text-blue-600 rounded-full font-bold'
                    }}
                />
            </div>

            {/* Upcoming Meeting */}
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-[15px] font-bold text-zinc-900">Upcoming Meeting</h3>
                <MoreVertical size={16} className="text-zinc-400 cursor-pointer" />
            </div>

            <div className="flex flex-col">
                <UpcomingMeetingItem
                    title="December Budget Revision"
                    due="14 Mar 2025"
                    names={['Natalie', 'Smith']}
                    avatarColors={['bg-pink-100', 'bg-purple-100']}
                />
                <UpcomingMeetingItem
                    title="Hire 2 marketing specialists"
                    due="16 Mar 2025"
                    names={['Rowald']}
                    avatarColors={['bg-yellow-100']}
                />
                <UpcomingMeetingItem
                    title="Hire 2 marketing specialists"
                    due="19 Mar 2025"
                    names={['Kagaar 2']}
                    avatarColors={['bg-green-100']}
                />
            </div>

        </div>
    );
};

export default RightCalendarSidebar;
