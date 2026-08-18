import React, { memo } from 'react';
import { useFreelanceRightPanel } from '../../hooks/useFreelanceData';

/**
 * FreelanceRightPanel — Right sidebar for freelance section
 * Matches the existing RightSidebar design but with freelance-specific data
 * Sections: Notifications, Recent Applications, Activities
 */

interface SectionHeaderProps {
    title: string;
}

const SectionHeader = memo(({ title }: SectionHeaderProps) => (
    <h3 className="text-[15px] font-bold text-zinc-900 mb-5">{title}</h3>
));
SectionHeader.displayName = 'SectionHeader';

interface NotificationItemProps {
    name: string;
    message: string;
    time: string;
}

const NotificationItem = memo(({ name, message, time }: NotificationItemProps) => (
    <div className="flex gap-3 mb-3.5 items-start group cursor-pointer">
        <div className="shrink-0 mt-0.5">
            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 group-hover:bg-blue-100 transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
            </div>
        </div>
        <div className="flex-1 min-w-0 pt-0.5">
            <p className="text-[12px] text-zinc-900 leading-tight mb-0.5">
                <span className="font-semibold">{name}</span>{' '}
                <span className="text-zinc-600 font-medium">{message}</span>
            </p>
            <p className="text-[11px] text-zinc-400">{time}</p>
        </div>
    </div>
));
NotificationItem.displayName = 'NotificationItem';

interface ApplicationItemProps {
    name: string;
    message: string;
    time: string;
}

const ApplicationItem = memo(({ name, message, time }: ApplicationItemProps) => (
    <div className="flex gap-3 mb-3.5 items-start group cursor-pointer">
        <div className="shrink-0 mt-0.5">
            <div className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center text-teal-500 group-hover:bg-teal-100 transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
            </div>
        </div>
        <div className="flex-1 min-w-0 pt-0.5">
            <p className="text-[12px] text-zinc-900 leading-tight mb-0.5">
                <span className="font-semibold">{name}</span>{' '}
                <span className="text-zinc-600 font-medium">{message}</span>
            </p>
            <p className="text-[11px] text-zinc-400">{time}</p>
        </div>
    </div>
));
ApplicationItem.displayName = 'ApplicationItem';

interface ActivityItemProps {
    title: string;
    subtitle: string;
    checked: boolean;
}

const ActivityItem = memo(({ title, subtitle, checked }: ActivityItemProps) => (
    <div className="flex gap-3 mb-3.5 items-start group cursor-pointer">
        <div className="shrink-0 mt-0.5 ml-1">
            <div
                className={`w-4 h-4 rounded-[3px] border flex items-center justify-center transition-colors ${checked
                    ? 'bg-indigo-600 border-indigo-600'
                    : 'bg-transparent border-zinc-300 group-hover:border-zinc-400'
                    }`}
            >
                {checked && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                )}
            </div>
        </div>
        <div className="flex-1 min-w-0 ml-1">
            <p className={`text-[12px] font-medium leading-tight mb-0.5 ${checked ? 'line-through text-zinc-500' : 'text-zinc-800'}`}>
                {title}
            </p>
            <p className="text-[11px] text-zinc-400">{subtitle}</p>
        </div>
    </div>
));
ActivityItem.displayName = 'ActivityItem';

/** Right panel shimmer */
const RightPanelSkeleton = () => (
    <div className="space-y-6 animate-pulse">
        {[1, 2, 3].map((section) => (
            <div key={section}>
                <div className="h-4 bg-zinc-100 rounded w-24 mb-4" />
                {[1, 2, 3].map((item) => (
                    <div key={item} className="flex gap-3 mb-3">
                        <div className="w-8 h-8 rounded-full bg-zinc-100" />
                        <div className="flex-1">
                            <div className="h-3 bg-zinc-100 rounded w-3/4 mb-1" />
                            <div className="h-2 bg-zinc-100 rounded w-1/2" />
                        </div>
                    </div>
                ))}
            </div>
        ))}
    </div>
);

interface FreelanceRightPanelProps {
    onClose?: () => void;
}

const FreelanceRightPanel = memo(({ onClose }: FreelanceRightPanelProps) => {
    const { notifications, applications, activities, isLoading } = useFreelanceRightPanel();

    return (
        <div
            className="w-[280px] h-full bg-white border-l border-zinc-100 flex flex-col overflow-hidden pt-4 pb-8 px-6 z-30 shadow-xl xl:shadow-none"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
        >
            <div className="flex flex-col h-full overflow-y-auto no-scrollbar">
                {isLoading ? (
                    <RightPanelSkeleton />
                ) : (
                    <>
                        {/* Notifications */}
                        <div className="shrink-0 mb-5">
                            <SectionHeader title="Notifications" />
                            <div>
                                {notifications?.map((n: any) => (
                                    <NotificationItem key={n.id} name={n.name} message={n.message} time={n.time} />
                                ))}
                            </div>
                        </div>

                        {/* Recent Applications */}
                        <div className="shrink-0 mb-5">
                            <SectionHeader title="Recent Applications" />
                            <div>
                                {applications?.map((a: any) => (
                                    <ApplicationItem key={a.id} name={a.name} message={a.message} time={a.time} />
                                ))}
                            </div>
                        </div>

                        {/* Activities */}
                        <div className="flex-1 min-h-0">
                            <SectionHeader title="Activities" />
                            <div>
                                {activities?.map((a: any) => (
                                    <ActivityItem key={a.id} title={a.title} subtitle={a.subtitle} checked={a.checked} />
                                ))}
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
});

FreelanceRightPanel.displayName = 'FreelanceRightPanel';

export default FreelanceRightPanel;
