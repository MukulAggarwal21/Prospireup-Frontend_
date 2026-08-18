
import React, { memo } from 'react';
import { Menu, Bell, CheckCircle2, Star, AlertCircle } from 'lucide-react';



const LiveActiveWork = memo(() => {
    // In Next.js App Router, sidebar toggle is handled by the parent layout
    const onToggleLeftSidebar = () => { };

    return (
        <div className="flex-1 h-full bg-white flex flex-col overflow-hidden">
            {/* Top Bar */}
            <div className="h-[52px] flex items-center justify-between px-5 shrink-0 bg-white z-20 border-b border-zinc-100/50">
                <div className="flex items-center gap-3 text-zinc-400">
                    <div onClick={onToggleLeftSidebar} className="xl:cursor-default cursor-pointer xl:pointer-events-none hover:text-zinc-600 transition-colors">
                        <Menu size={18} />
                    </div>
                    <span className="text-[13px] font-normal">Freelance / Live Active Work</span>
                </div>
                <div className="flex items-center gap-5">
                    <div className="relative cursor-pointer"><Bell size={18} className="text-zinc-400" /></div>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 px-5 pb-4 pt-4 flex flex-col min-h-0 overflow-hidden">
                <div className="mb-4 shrink-0">
                    <h1 className="text-[20px] font-bold text-zinc-900 tracking-tight">Live Active Work</h1>
                    <p className="text-[12px] text-zinc-500 mt-0.5">Review your Active projects and earnings</p>
                </div>


            </div>
        </div>
    );
});

LiveActiveWork.displayName = 'LiveActiveWork';

export default LiveActiveWork;
