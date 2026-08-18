import React, { memo } from 'react';
import {
    Menu,
    Bell,
    Layout,
    Mail,
    ClipboardList,
    Calendar,
    Users,
    Plus,
} from 'lucide-react';
import JobStatsCard from '../candidate/components/JobStatsCard';
import JobOverviewCard from '../candidate/components/JobOverviewCard';
import JobApplicationChart from '../candidate/components/JobApplicationChart';
import ApplicationPipelineCard from '../candidate/components/ApplicationPipelineCard';
import InterviewCard from '../candidate/components/InterviewCard';
import { JobDashboardLoadingSkeleton } from '../candidate/components/JobLoadingShimmer';
import { useJobDashboard } from '../hooks/useJobData';

/**
 * JobDashboard — Main overview page for Job section
 * Layout: Matches the design image exactly
 * Content: Stats → Overview+Chart → Pipeline+Interviews (all scrollable)
 */

// Stat card icon components
const StatIcons = {
    TotalActiveJobs: () => (
        <Mail size={16} className="text-zinc-500" />
    ),
    ApplicationsReceived: () => (
        <ClipboardList size={16} className="text-zinc-500" />
    ),
    InterviewsSchedule: () => (
        <Calendar size={16} className="text-zinc-500" />
    ),
    TotalHired: () => (
        <Users size={16} className="text-zinc-500" />
    ),
};

interface JobDashboardProps {
    onToggleLeftSidebar?: () => void;
    onToggleRightSidebar?: () => void;
}

const JobDashboard = memo(({ onToggleLeftSidebar, onToggleRightSidebar }: JobDashboardProps) => {
    const { stats, overview, applicationChart, pipeline, interviews, isLoading, hasError } = useJobDashboard();

    if (isLoading) {
        return (
            <div className="flex-1 h-full bg-white flex flex-col overflow-hidden">
                {/* Top Bar */}
                <div className="h-[52px] flex items-center justify-between px-5 shrink-0 bg-white z-20 border-b border-zinc-100/50">
                    <div className="flex items-center gap-3 text-zinc-400">
                        <div onClick={onToggleLeftSidebar} className="xl:cursor-default cursor-pointer xl:pointer-events-none hover:text-zinc-600 transition-colors">
                            <Menu size={18} className="text-zinc-400" />
                        </div>
                        <span className="text-[13px] text-zinc-400 font-normal">Job Dashboards</span>
                    </div>
                    <div className="flex items-center gap-5">
                        <div className="relative cursor-pointer"><Bell size={18} className="text-zinc-400" /></div>
                        <div className="cursor-pointer" onClick={onToggleRightSidebar}><Layout size={18} className="text-zinc-400" /></div>
                    </div>
                </div>
                <JobDashboardLoadingSkeleton />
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
                    <span className="text-[13px] text-zinc-400 font-normal">Job Dashboards</span>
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
                        Add New Job
                    </button>
                </div>

                {/* Stats Row — 2-col on mobile, 4-col on md+ */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
                    <JobStatsCard
                        icon={StatIcons.TotalActiveJobs}
                        title="Total Active Jobs"
                        value={stats?.totalActiveJobs?.toLocaleString() || '0'}
                    />
                    <JobStatsCard
                        icon={StatIcons.ApplicationsReceived}
                        title="Applications Received"
                        value={stats?.applicationsReceived?.toLocaleString() || '0'}
                    />
                    <JobStatsCard
                        icon={StatIcons.InterviewsSchedule}
                        title="Interviews Schedule"
                        value={stats?.interviewsSchedule?.toLocaleString() || '0'}
                    />
                    <JobStatsCard
                        icon={StatIcons.TotalHired}
                        title="Total Hired"
                        value={stats?.totalHired?.toLocaleString() || '0'}
                    />
                </div>

                {/* Row 2: Job Overview + Job Application Chart — stacked on mobile, side-by-side on lg+ */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-4">
                    <div className="min-h-[240px]">
                        <JobOverviewCard items={overview} />
                    </div>
                    <div className="min-h-[240px]">
                        <JobApplicationChart data={applicationChart} />
                    </div>
                </div>

                {/* Row 3: Application Pipeline + Interview This Week — stacked on mobile, side-by-side on lg+ */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                    <div className="min-h-[240px]">
                        <ApplicationPipelineCard items={pipeline} />
                    </div>
                    <div className="min-h-[240px]">
                        <InterviewCard interviews={interviews} />
                    </div>
                </div>
            </div>
        </div>
    );
});

JobDashboard.displayName = 'JobDashboard';

export default JobDashboard;
