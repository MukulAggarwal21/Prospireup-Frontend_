export default function ActiveJobsPage() {
    return (
        <div className="flex-1 h-full bg-white flex flex-col overflow-hidden">
            <div className="h-[52px] flex items-center px-5 shrink-0 bg-white z-20 border-b border-zinc-100/50">
                <span className="text-[13px] text-zinc-400 font-normal">View Active Jobs</span>
            </div>
            <div className="flex-1 px-5 pb-6 pt-4 overflow-y-auto no-scrollbar">
                <h1 className="text-[22px] font-bold text-zinc-900 mb-2 tracking-tight">Active Jobs</h1>
                <p className="text-[13px] text-zinc-500">View and manage your currently active job listings.</p>
            </div>
        </div>
    );
}
