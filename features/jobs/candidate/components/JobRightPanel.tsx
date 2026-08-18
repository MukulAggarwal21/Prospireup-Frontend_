import React, { memo } from 'react';
import { useJobRightPanel } from '../../hooks/useJobData';

/**
 * JobRightPanel — Right sidebar for job section
 * Matches the existing RightSidebar/FreelanceRightPanel design
 * Sections: Notifications, Job's Snapshot, Recent Applications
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

interface SnapshotItemProps {
    message: string;
    time: string;
}

const SnapshotItem = memo(({ message, time }: SnapshotItemProps) => (
    <div className="flex gap-3 mb-3.5 items-start group cursor-pointer">
        <div className="shrink-0 mt-0.5">
            <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center text-amber-500 group-hover:bg-amber-100 transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
            </div>
        </div>
        <div className="flex-1 min-w-0 pt-0.5">
            <p className="text-[12px] text-zinc-900 leading-tight mb-0.5 font-medium">{message}</p>
            <p className="text-[11px] text-zinc-400">{time}</p>
        </div>
    </div>
));
SnapshotItem.displayName = 'SnapshotItem';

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

interface JobRightPanelProps {
    onClose?: () => void;
}

const JobRightPanel = memo(({ onClose }: JobRightPanelProps) => {
    const { notifications, snapshot, recentApplications, isLoading } = useJobRightPanel();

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

                        {/* Job's Snapshot */}
                        <div className="shrink-0 mb-5">
                            <SectionHeader title="Job's Snapshot" />
                            <div>
                                {snapshot?.map((s: any) => (
                                    <SnapshotItem key={s.id} message={s.message} time={s.time} />
                                ))}
                            </div>
                        </div>

                        {/* Recent Applications */}
                        <div className="flex-1 min-h-0">
                            <SectionHeader title="Recent Applications" />
                            <div>
                                {recentApplications?.map((a: any) => (
                                    <ApplicationItem key={a.id} name={a.name} message={a.message} time={a.time} />
                                ))}
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
});

JobRightPanel.displayName = 'JobRightPanel';

export default JobRightPanel;
