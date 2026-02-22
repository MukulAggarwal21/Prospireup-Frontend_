import React from 'react';

interface SectionHeaderProps {
    title: string;
    className?: string;
}

const SectionHeader = ({ title }: SectionHeaderProps) => (
    <h3 className="text-[15px] font-bold text-zinc-900 mb-6">{title}</h3>
);

interface NotificationItemProps {
    name: string;
    message: string;
    time: string;
}

const NotificationItem = ({ name, message, time }: NotificationItemProps) => (
    <div className="flex gap-3 mb-4 items-start group cursor-pointer  ">
        <div className="shrink-0 mt-0.5">
            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 group-hover:bg-blue-100 transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
            </div>
        </div>
        <div className="flex-1 min-w-0 pt-0.5">
            <p className="text-[12px] text-zinc-900 leading-tight mb-0.5">
                <span className="font-semibold">{name}</span> <span className="text-zinc-600 font-medium">{message}</span>
            </p>
            <p className="text-[11px] text-zinc-400">{time}</p>
        </div>
    </div>
);

interface AlertItemProps {
    title: string;
    time: string;
}

const AlertItem = ({ title, time }: AlertItemProps) => (
    <div className="flex gap-3 mb-4 items-start group cursor-pointer">
        <div className="shrink-0 mt-0.5">
            <div className="w-8 h-8 flex items-center justify-center">
                <svg className="w-5 h-5 text-gray-500 group-hover:text-gray-700 transition-colors" viewBox="0 0 24 24" fill="currentColor">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
            </div>
        </div>
        <div className="flex-1 min-w-0 pt-1">
            <p className="text-[12px] font-semibold text-zinc-800 leading-tight mb-0.5">{title}</p>
            <p className="text-[11px] text-zinc-400">{time}</p>
        </div>
    </div>
);

interface ActivityItemProps {
    title: string;
    sub?: string;
    time?: string;
    checked?: boolean;
}

const ActivityItem = ({ title, sub, time, checked }: ActivityItemProps) => (
    <div className="flex gap-3 mb-4 items-start group cursor-pointer">
        <div className="shrink-0 mt-0.5 ml-1">
            <div className={`w-4 h-4 rounded-[3px] border flex items-center justify-center transition-colors ${checked ? 'bg-indigo-600 border-indigo-600' : 'bg-transparent border-zinc-300 group-hover:border-zinc-400'}`}>
                {checked && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
            </div>
        </div>
        <div className="flex-1 min-w-0 ml-1">
            <p className={`text-[12px] font-medium leading-tight mb-0.5 ${checked ? 'text-zinc-800' : 'text-zinc-800'}`}>{title}</p>
            <p className="text-[11px] text-zinc-400">{sub || time}</p>
        </div>
    </div>
);

interface RightSidebarProps {
    onClose?: () => void;
}

const RightSidebar = ({ onClose }: RightSidebarProps) => {
    return (
        <div className="w-[280px] h-full  bg-white border-l border-zinc-100 flex flex-col overflow-hidden pt-4 pb-8 px-6 z-30 shadow-xl xl:shadow-none" style={{ fontFamily: 'Montserrat, sans-serif' }}
        >
            <div className="flex flex-col h-full">

                {/* Notifications */}
                <div className="shrink-0 mb-6 ">
                    <SectionHeader title="Notifications" className="bg-red-900" />
                    <div>
                        <NotificationItem name="Rahul" message="have a Message for You" time="59 minutes ago" />
                        <NotificationItem name="Shub" message="have a Message for You" time="59 minutes ago" />
                        <NotificationItem name="Sid" message="have a Message for You" time="59 minutes ago" />
                        {/* <NotificationItem name="New user" message="registered." time="59 minutes ago" /> */}
                    </div>
                </div>

                {/* Job's Snapshot */}
                <div className="shrink-0 mb-6">
                    <SectionHeader title="Job's Snapshot" />
                    <div>
                        <AlertItem title="Low Candidate on Taxtion" time="59 minutes ago" />
                        <AlertItem title="Low Candidate on Taxtion" time="59 minutes ago" />
                        {/* <AlertItem title="Low Candidate on Taxtion" time="59 minutes ago" /> */}
                        <AlertItem title="Low Candidate on Taxtion" time="59 minutes ago" />
                    </div>
                </div>

                {/* Activities */}
                <div className="flex-1 min-h-0">
                    <SectionHeader title="Activities" />
                    <div>
                        <ActivityItem title="Changed the style." sub="Just now" time="" />
                        <ActivityItem title="Released a new version." sub="59 minutes ago" time="" />
                        {/* <ActivityItem title="Submitted a bug." sub="12 hours ago" time="" /> */}
                        {/* <ActivityItem title="Introduction to UI" time="Today, 11:59 AM" checked={true} /> */}
                        <ActivityItem title="Basics of Figma" time="Feb 2, 2025" checked={true} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RightSidebar;
