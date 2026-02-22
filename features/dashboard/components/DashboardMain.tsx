import React from 'react';
import StatsPanel from './panels/StatsPanel';

// Icons - Optimized with Lucide React
import {
    Menu,
    Bell,
    Layout,
    ChevronRight,
    Briefcase,
    Globe,
    Video,
    FileText,
    Calendar,
    Clock,
    MessageSquare,
    Users,
    ClipboardCheck,
    MonitorPlay
} from 'lucide-react';

const Icons = {
    BreadcrumbMenu: () => <Menu size={18} className="text-zinc-400 hover:text-zinc-600 cursor-pointer" />,
    Bell: () => <Bell size={18} className="text-zinc-400 hover:text-zinc-600 transition-colors cursor-pointer" />,
    Layout: () => <Layout size={18} className="text-zinc-400 hover:text-zinc-600 transition-colors cursor-pointer" />,
    ChevronRight: () => <ChevronRight size={14} className="text-zinc-400" />,

    // Specific Status Icons (Professional & Semantic)
    Jobs: () => <Briefcase size={18} className="text-zinc-500" strokeWidth={2} />,
    Freelance: () => <Globe size={18} className="text-zinc-500" strokeWidth={2} />,
    Interview: () => <Video size={18} className="text-zinc-500" strokeWidth={2} />,
    Applications: () => <FileText size={18} className="text-zinc-500" strokeWidth={2} />,

    // Other UI Icons
    Calendar: () => <Calendar size={14} />,
    Clock: () => <Clock size={14} />,
    Messages: () => <MessageSquare size={18} className="text-zinc-500" />,
    Users: () => <Users size={18} className="text-zinc-500" />,
    Candidates: () => <ClipboardCheck size={18} className="text-zinc-500" />,

    // Map existing generic names to new ones or appropriate Lucide icons for compatibility/semantic usage
    Mail: () => <FileText size={18} className="text-zinc-500" />,
    Briefcase: () => <Briefcase size={18} className="text-zinc-500" />,
    User: () => <Users size={18} className="text-zinc-500" />,
    Clipboard: () => <ClipboardCheck size={18} className="text-zinc-500" />,

    // Tab Icons
    JobIcon: () => <Briefcase size={16} />,
    FreelanceIcon: () => <Globe size={16} />,
    InterviewIcon: () => <Video size={16} />, // Renamed for consistency but need to check usage
};

// 1. Square Stats Card - Compact
interface StatCardProps {
    icon: React.ElementType;
    title: string;
    value: string | number;
}

const StatCard = ({ icon: Icon, title, value }: StatCardProps) => (
    <div className="bg-white border border-zinc-200 rounded-lg p-3.5 flex flex-col justify-between hover:shadow-md hover:border-zinc-300 transition-all cursor-pointer group shadow-sm h-[108px]">
        <div className="flex justify-between items-start w-full">
            <div className="w-8 h-8 bg-zinc-50 rounded-lg flex items-center justify-center border border-zinc-100 group-hover:bg-indigo-50 group-hover:border-indigo-100 transition-colors shrink-0">
                <Icon />
            </div>
            <div className="text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity">
                <Icons.ChevronRight />
            </div>
        </div>
        <div>
            <div className="text-zinc-500 text-[11px] font-medium mb-0.5">{title}</div>
            <div className="text-[24px] font-bold text-zinc-900 leading-none tracking-tight">{value}</div>
        </div>
    </div>
);

interface SideStatItemProps {
    icon: React.ElementType;
    title: string;
    value: string | number;
}

const SideStatItem = ({ icon: Icon, title, value }: SideStatItemProps) => (
    <div className="bg-white border border-zinc-200 rounded-sm pl-5 pr-1 py-3 hover:border-zinc-300 hover:shadow-md transition-all cursor-pointer group flex items-center gap-2 flex-1 min-h-0 shadow-[0_2px_4px_rgba(0,0,0,0.02)]">
        <div className="flex flex-col justify-center flex-1 min-w-0">
            <div className="text-zinc-500 text-[11px] font-bold uppercase tracking-wide mb-0.5 truncate">{title}</div>
            <div className="text-[18px] font-bold text-zinc-900 leading-none">{value}</div>
        </div>
        <div className="w-10 h-10 bg-zinc-50 rounded-lg flex items-center justify-center border border-zinc-100/50 shrink-0 group-hover:bg-indigo-50 group-hover:border-indigo-100 transition-colors">
            <Icon />
        </div>
        <div className="text-zinc-300 transform scale-90 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
            <Icons.ChevronRight />
        </div>
    </div>
);




interface DashboardMainProps {
    onToggleLeftSidebar?: () => void;
    onToggleRightSidebar?: () => void;
}

const DashboardMain = ({ onToggleLeftSidebar, onToggleRightSidebar }: DashboardMainProps) => {
    return (
        <div className="flex-1 h-full bg-white flex flex-col overflow-hidden">
            {/* Top Bar - Minimal */}
            <div className="h-[60px] flex items-center justify-between px-4 md:px-6 shrink-0 bg-white z-20">
                <div className="flex items-center gap-3 text-zinc-400">
                    {/* Mobile Sidebar Toggle */}
                    <div onClick={onToggleLeftSidebar} className="xl:cursor-default cursor-pointer xl:pointer-events-none hover:text-zinc-600 transition-colors">
                        <Icons.BreadcrumbMenu />
                    </div>
                    <span className="text-[13px] text-zinc-400 font-normal">Freelance Dashboards</span>
                </div>
                <div className="flex items-center gap-5">
                    <div className="relative cursor-pointer hover:text-zinc-600 transition-colors">
                        <Icons.Bell />
                        <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-red-500 rounded-full border border-white translate-x-0.5 -translate-y-0.5"></div>
                    </div>
                    {/* Right Sidebar Toggle for Mobile */}
                    <div
                        className="hover:text-zinc-600 transition-colors cursor-pointer"
                        onClick={onToggleRightSidebar}
                    >
                        <Icons.Layout />
                    </div>
                </div>
            </div>

            {/* Main Content Area - Responsive Layout */}
            <div className="flex-1 px-4 md:px-6 pb-6 pt-1 flex flex-col xl:min-h-0 overflow-y-auto xl:overflow-hidden">

                {/* 1. Greeting Section */}
                <div className="mb-4 shrink-0">
                    <h1 className="text-[20px] md:text-[24px] font-bold text-zinc-900 mb-0.5 tracking-tight">Hello Shubham <span className="inline-block animate-wave">👋🏻</span></h1>
                    <p className="text-[13px] md:text-[14px] text-zinc-500">Here's your ProspireUp overview for a productive day.</p>
                </div>

                {/* 2. Stats Row - Responsive Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-4 shrink-0">
                    <StatCard icon={Icons.Jobs} title="Total Active Jobs" value="1,251" />
                    <StatCard icon={Icons.Freelance} title="Active Freelance Work" value="43" />
                    <StatCard icon={Icons.Interview} title="Interviews Schedule" value="162" />
                    <StatCard icon={Icons.Applications} title="Applications Received" value="5" />
                </div>

                {/* 3. Bottom Split Section - Stack on Mobile, Row on Desktop */}
                <div className="flex flex-col xl:flex-row gap-4 flex-1 xl:min-h-0 h-auto xl:h-full">

                    {/* Left Column: What's Happening Today */}
                    <div className="w-full xl:w-[32%] flex flex-col shrink-0">
                        <div className="border border-zinc-200 rounded-sm p-4 h-full flex flex-col bg-white shadow-sm overflow-hidden">
                            <h2 className="text-[16px] md:text-[17px] font-bold text-zinc-900 mb-3 shrink-0 px-1">What's Happening Today!</h2>
                            <div className="flex flex-col gap-2 flex-1 min-h-0">
                                <SideStatItem icon={Icons.Applications} title="Today's New Applications" value="1,251" />
                                <SideStatItem icon={Icons.Interview} title="Interview Scheduled" value="162" />
                                <SideStatItem icon={Icons.Messages} title="Today's Message Received" value="162" />
                                <SideStatItem icon={Icons.Candidates} title="Shortlisted Candidates" value="162" />
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Detailed Lists - Dynamic Panels */}
                    <div className="flex-1 flex flex-col min-h-0 h-[600px] xl:h-auto">
                        <div className="border border-zinc-200 xl:border-l-0 xl:border-r-zinc-200 p-5 h-full flex flex-col bg-white shadow-sm overflow-hidden rounded-md xl:rounded-r-md xl:rounded-l-none">
                            <StatsPanel />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardMain;