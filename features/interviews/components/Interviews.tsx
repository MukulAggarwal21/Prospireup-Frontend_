import { useState } from 'react';
import { Video, Plus, Calendar as CalendarIcon, ArrowRight, Clock, CheckSquare, Menu, Bell, Layout } from 'lucide-react';
import RightCalendarSidebar from './RightCalendarSidebar';
import { JoinMeetingModal, ScheduleMeetingModal, NewMeetingModal } from './MeetingModals';

interface ActionCardProps {
    icon: React.ReactNode;
    title: string;
    subtitle: string;
    onClick: () => void;
}

const ActionCard = ({ icon, title, subtitle, onClick }: ActionCardProps) => (
    <div
        onClick={onClick}
        className="flex flex-col items-center justify-center sm:flex-row sm:items-center sm:justify-start gap-2 sm:gap-4 cursor-pointer group bg-[#F9FAFB] hover:bg-[#F3F4F6] border border-transparent hover:border-zinc-200 transition-all rounded-lg p-2.5 sm:p-4 min-w-0"
    >
        <div className="w-9 h-9 sm:w-10 sm:h-10 bg-black text-white rounded-[8px] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-200 shrink-0">
            {icon}
        </div>
        <div className="min-w-0 text-center sm:text-left">
            <h3 className="text-[11px] sm:text-[14px] font-bold text-zinc-900 leading-tight mb-0 sm:mb-0.5 truncate">{title}</h3>
            <p className="hidden sm:block text-[11px] text-zinc-500 font-medium">{subtitle}</p>
        </div>
    </div>
);


interface MeetingItemProps {
    name: string;
    date: string;
    role: string;
    onViewDetails: () => void;
}

const MeetingItem = ({ name, date, role, onViewDetails }: MeetingItemProps) => (
    <div className="bg-white border border-zinc-100 rounded-lg p-3.5 sm:p-5 flex items-center justify-between gap-3 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.03)] transition-shadow">
        <div className="min-w-0">
            <h3 className="text-[13px] sm:text-[15px] font-bold text-zinc-900 mb-1 truncate">{name}</h3>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-zinc-500 text-[11px] sm:text-[12px]">
                <div className="flex items-center gap-1.5">
                    <CalendarIcon size={12} />
                    <span>{date}</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <CheckSquare size={12} />
                    <span>{role}</span>
                </div>
            </div>
        </div>
        <button
            onClick={onViewDetails}
            className="shrink-0 bg-[#EBF2FF] hover:bg-[#DEE9FD] text-[#2F65E4] px-3 sm:px-5 py-2 rounded-md text-[11px] sm:text-[12px] font-semibold transition-colors flex items-center gap-1"
        >
            <span className="hidden xs:inline">View </span>Details
            <ArrowRight size={13} />
        </button>
    </div>
);

const Interviews = () => {
    const [modalOpen, setModalOpen] = useState<string | null>(null);
    const [isRightSidebarOpen, setIsRightSidebarOpen] = useState(false);

    // In Next.js App Router, sidebar toggle is handled by the parent layout
    const onToggleLeftSidebar = () => { };

    return (
        // Adjusted margins: Removed fixed margins, use full height of flex parent
        <div className="flex-1 h-full bg-white flex flex-col overflow-hidden font-['Montserrat',sans-serif]">

            {/* Top Bar - Matching DashboardMain - No border */}
            <div className="relative h-[60px] flex items-center justify-between px-4 xl:px-6 shrink-0 bg-white z-20">
                <div className="absolute bottom-[6px] left-0 w-full h-[1px] bg-zinc-100" />
                <div className="flex items-center gap-3 text-zinc-400">
                    <div onClick={onToggleLeftSidebar} className="cursor-pointer xl:cursor-default xl:pointer-events-none hover:text-zinc-600">
                        <Menu size={18} />
                    </div>
                    <span className="text-[13px] text-zinc-400 font-normal">Meeting</span>
                </div>
                <div className="flex items-center gap-5">
                    <div className="relative cursor-pointer hover:text-zinc-600 transition-colors">
                        <Bell size={18} className="text-zinc-400" />
                        <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-red-500 rounded-full border border-white translate-x-0.5 -translate-y-0.5"></div>
                    </div>
                    {/* Right Sidebar Toggle */}
                    <div
                        className="hover:text-zinc-600 transition-colors cursor-pointer xl:hidden"
                        onClick={() => setIsRightSidebarOpen(true)}
                    >
                        <Layout size={18} className="text-zinc-400" />
                    </div>
                    {/* Placeholder for desktop layout icon if needed, or keep hidden */}
                    <div className="hidden xl:block hover:text-zinc-600 transition-colors cursor-pointer">
                        <Layout size={18} className="text-zinc-400" />
                    </div>
                </div>
            </div>

            {/* Content Wrapper including sidebar */}
            <div className="flex-1 flex min-h-0 relative overflow-hidden">

                {/* Center Content - Flex column */}
                <div className="flex-1 flex flex-col min-w-0 overflow-hidden px-4 md:px-6 xl:px-10 pt-1 pb-2">

                    {/* Static Header Area */}
                    <div className="shrink-0 mb-3">
                        <h1 className="text-[18px] md:text-[24px] font-bold text-zinc-900 mb-3 xl:mb-5">Meetings</h1>

                        {/* Top Actions - 3 equal cols on ALL screen sizes, compact on mobile */}
                        <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-5 mb-4 xl:mb-8">
                            <ActionCard
                                icon={<Video size={16} fill="currentColor" className="text-white sm:w-5 sm:h-5" />}
                                title="New Meeting"
                                subtitle="Start New Meeting"
                                onClick={() => setModalOpen('new')}
                            />
                            <ActionCard
                                icon={<Plus size={16} strokeWidth={3} className="sm:w-5 sm:h-5" />}
                                title="Join Meeting"
                                subtitle="Via Invitation Link"
                                onClick={() => setModalOpen('join')}
                            />
                            <ActionCard
                                icon={<CalendarIcon size={16} strokeWidth={2.5} className="sm:w-5 sm:h-5" />}
                                title="Schedule Meeting"
                                subtitle="Plan Your Meeting"
                                onClick={() => setModalOpen('schedule')}
                            />
                        </div>

                        {/* Section Header */}
                        <div>
                            <h2 className="text-[13px] sm:text-[15px] xl:text-[16px] font-bold text-zinc-900 mb-0.5">You have 6 meetings today!</h2>
                            <p className="text-[11px] sm:text-[12px] text-zinc-400">2 hours left for the next meeting</p>
                        </div>
                    </div>

                    {/* Scrollable List */}
                    <div className="flex-1 flex flex-col gap-3 overflow-y-auto no-scrollbar pb-6 min-h-0">
                        <MeetingItem
                            name="Shubham Singh"
                            date="2th November ,2025"
                            role="UI/UX Design"
                            onViewDetails={() => setModalOpen('schedule')}
                        />
                        <MeetingItem
                            name="Mukul Aggarwal"
                            date="2th November ,2025"
                            role="Web Developer"
                            onViewDetails={() => setModalOpen('schedule')}
                        />
                        <MeetingItem
                            name="Tushar Aggarwal"
                            date="2th November ,2025"
                            role="CA Tax Auditor"
                            onViewDetails={() => setModalOpen('schedule')}
                        />
                        <MeetingItem
                            name="Karan Singh"
                            date="2th November ,2025"
                            role="Digital Marketing"
                            onViewDetails={() => setModalOpen('schedule')}
                        />
                        <MeetingItem
                            name="Sarthak Aggarwal"
                            date="2th November ,2025"
                            role="Content Writer"
                            onViewDetails={() => setModalOpen('schedule')}
                        />
                    </div>
                </div>

                {/* Right Sidebar - Desktop (Static) */}
                <div className="hidden xl:block h-full shrink-0">
                    <RightCalendarSidebar />
                </div>

                {/* Right Sidebar - Mobile (Drawer) */}
                <div className={`fixed inset-y-0 right-0 z-50 transform transition-transform duration-300 ease-in-out xl:hidden ${isRightSidebarOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}>
                    {/* Pass a dummy onClose or manage toggle outside. RightCalendarSidebar doesn't have close button internal logic for this parent state except if modified. 
                            We can wrap it or just rely on overlay click. */}
                    <RightCalendarSidebar />
                </div>
                {/* Mobile Overlay for Right Sidebar */}
                {isRightSidebarOpen && (
                    <div
                        className="fixed inset-0 bg-black/40 z-40 xl:hidden backdrop-blur-sm"
                        onClick={() => setIsRightSidebarOpen(false)}
                    />
                )}

            </div>

            {/* Modals - Fixed Overlay */}
            {modalOpen === 'join' && <JoinMeetingModal onClose={() => setModalOpen(null)} />}
            {modalOpen === 'schedule' && <ScheduleMeetingModal onClose={() => setModalOpen(null)} />}
            {modalOpen === 'new' && <NewMeetingModal onClose={() => setModalOpen(null)} />}
        </div>
    );
};

export default Interviews;
