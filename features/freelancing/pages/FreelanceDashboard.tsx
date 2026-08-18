import React, { memo } from 'react';
import {
    Menu,
    Bell,
    Layout,
    Mail,
    ClipboardList,
    Globe,
    Users,
    Plus,
} from 'lucide-react';
import FreelanceStatsCard from '../candidate/components/FreelanceStatsCard';
import FreelanceOverviewCard from '../candidate/components/FreelanceOverviewCard';
import ExpenseChart from '../candidate/components/ExpenseChart';
import PipelineCard from '../candidate/components/PipelineCard';
import MilestonesCard from '../candidate/components/MilestonesCard';
import { DashboardLoadingSkeleton } from '../candidate/components/LoadingShimmer';
import { useFreelanceDashboard } from '../hooks/useFreelanceData';

/**
 * FreelanceDashboard — Main overview page for Freelance section
 * Layout: Matches the design image exactly
 * Content: Stats → Overview+Expenses → Pipeline+Milestones (all scrollable)
 */

// Stat card icon components
const StatIcons = {
    PostedWork: () => (
        <Mail size={16} className="text-zinc-500" />
    ),
    Applications: () => (
        <ClipboardList size={16} className="text-zinc-500" />
    ),
    OngoingWork: () => (
        <Globe size={16} className="text-zinc-500" />
    ),
    TotalHired: () => (
        <Users size={16} className="text-zinc-500" />
    ),
};

interface StatCardProps {
    icon: React.ElementType;
    title: string;
    value: string | number;
}

const StatCard = ({ icon: Icon, title, value }: StatCardProps) => (
    <div className="bg-white border border-zinc-100 rounded-md p-3.5 flex flex-col justify-between hover:shadow-md hover:border-zinc-200 transition-all cursor-pointer group shadow-sm h-[110px]">
        <div className="flex justify-between items-start w-full">
            <div className="w-8 h-8 bg-zinc-50 rounded-lg flex items-center justify-center border border-zinc-100 group-hover:bg-indigo-50 group-hover:border-indigo-100 transition-colors shrink-0">
                <Icon />
            </div>
            <div className="text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
            </div>
        </div>
        <div>
            <div className="text-zinc-500 text-[11px] font-medium mb-0.5">{title}</div>
            <div className="text-[22px] font-bold text-zinc-900 leading-none tracking-tight">{value}</div>
        </div>
    </div>
);

interface FreelanceDashboardProps {
    onToggleLeftSidebar?: () => void;
    onToggleRightSidebar?: () => void;
}

const FreelanceDashboard = memo(({ onToggleLeftSidebar, onToggleRightSidebar }: FreelanceDashboardProps) => {
    const { stats, overview, pipeline, expenses, milestones, isLoading, hasError } = useFreelanceDashboard();

    if (isLoading) {
        return (
            <div className="flex-1 h-full bg-white flex flex-col overflow-hidden">
                {/* Top Bar */}
                <div className="h-[52px] flex items-center justify-between px-5 shrink-0 bg-white z-20 border-b border-zinc-100/50">
                    <div className="flex items-center gap-3 text-zinc-400">
                        <div onClick={onToggleLeftSidebar} className="xl:cursor-default cursor-pointer xl:pointer-events-none hover:text-zinc-600 transition-colors">
                            <Menu size={18} className="text-zinc-400" />
                        </div>
                        <span className="text-[13px] text-zinc-400 font-normal">Freelance Dashboards</span>
                    </div>
                    <div className="flex items-center gap-5">
                        <div className="relative cursor-pointer"><Bell size={18} className="text-zinc-400" /></div>
                        <div className="cursor-pointer" onClick={onToggleRightSidebar}><Layout size={18} className="text-zinc-400" /></div>
                    </div>
                </div>
                <DashboardLoadingSkeleton />
            </div>
        );
    }

    return (
        <div className="flex-1 h-full bg-white flex flex-col overflow-hidden">
            {/* Top Bar */}
            <div className="h-[52px] flex items-center justify-between px-4 md:px-6 shrink-0 bg-white z-20 border-b border-zinc-100/50">
                <div className="flex items-center gap-3 text-zinc-400">
                    <div
                        onClick={onToggleLeftSidebar}
                        className="xl:hidden cursor-pointer hover:text-zinc-600 transition-colors"
                    >
                        <Menu size={18} className="text-zinc-400 hover:text-zinc-600 cursor-pointer" />
                    </div>
                    <span className="text-[13px] text-zinc-400 font-normal">Freelance Dashboards</span>
                </div>
                <div className="flex items-center gap-5">
                    <div className="relative cursor-pointer hover:text-zinc-600 transition-colors">
                        <Bell size={18} className="text-zinc-400 hover:text-zinc-600 transition-colors cursor-pointer" />
                        <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-red-500 rounded-full border border-white translate-x-0.5 -translate-y-0.5" />
                    </div>
                    <div
                        className="xl:hidden hover:text-zinc-600 transition-colors cursor-pointer"
                        onClick={onToggleRightSidebar}
                    >
                        <Layout size={18} className="text-zinc-400 hover:text-zinc-600 transition-colors cursor-pointer" />
                    </div>
                </div>
            </div>

            {/* Main Content — Scrollable */}
            <div className="flex-1 px-4 md:px-6 pb-6 pt-4 overflow-y-auto no-scrollbar">
                {/* Greeting + CTA */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                    <div>
                        <h1 className="text-[20px] sm:text-[22px] font-bold text-zinc-900 mb-0.5 tracking-tight">
                            Hello Shubham <span className="inline-block animate-wave">👋🏻</span>
                        </h1>
                        <p className="text-[13px] text-zinc-500">Here&apos;s your ProspireUp overview for a productive day.</p>
                    </div>
                    <button className="flex items-center gap-2 bg-zinc-900 text-white text-[12px] font-semibold px-4 py-2.5 rounded-lg hover:bg-zinc-800 transition-colors shadow-sm shrink-0 self-start">
                        <Plus size={14} />
                        Add New FreelanceWork
                    </button>
                </div>

                {/* Stats Row — 2-col on mobile, 4-col on md+ */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
                    <FreelanceStatsCard
                        icon={StatIcons.PostedWork}
                        title="Posted Freelance Work"
                        value={stats?.postedWork?.toLocaleString() || '0'}
                    />
                    <FreelanceStatsCard
                        icon={StatIcons.Applications}
                        title="Applications Received"
                        value={stats?.applicationsReceived?.toLocaleString() || '0'}
                    />
                    <FreelanceStatsCard
                        icon={StatIcons.OngoingWork}
                        title="Ongoing Freelance Work"
                        value={stats?.ongoingWork?.toLocaleString() || '0'}
                    />
                    <FreelanceStatsCard
                        icon={StatIcons.TotalHired}
                        title="Total Hired"
                        value={stats?.totalHired?.toLocaleString() || '0'}
                    />
                </div>

                {/* Row 2: Freelance Overview + Expenses Chart — stacked on mobile, side-by-side on lg+ */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-4">
                    <div className="min-h-[240px]">
                        <FreelanceOverviewCard items={overview} />
                    </div>
                    <div className="min-h-[240px]">
                        <ExpenseChart data={expenses} />
                    </div>
                </div>

                {/* Row 3: Freelance Pipeline + My Milestones — stacked on mobile, side-by-side on lg+ */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                    <div className="min-h-[240px]">
                        <PipelineCard items={pipeline} />
                    </div>
                    <div className="min-h-[240px]">
                        <MilestonesCard items={milestones} />
                    </div>
                </div>
            </div>
        </div>
    );
});

FreelanceDashboard.displayName = 'FreelanceDashboard';

export default FreelanceDashboard;
