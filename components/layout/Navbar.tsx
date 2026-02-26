"use client";

import { Menu, Bell, Layout } from "lucide-react";
import { useUI } from "@/providers/ui-provider";

interface NavbarProps {
    breadcrumb: string;
    onToggleLeftSidebar?: () => void;
    onToggleRightSidebar?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
    breadcrumb,
    onToggleLeftSidebar,
    onToggleRightSidebar
}) => {
    const { toggleLeftSidebar, toggleRightSidebar } = useUI();

    return (
        <div className="h-[60px] flex items-center justify-between px-4 md:px-6 shrink-0 bg-white border-b border-zinc-100 z-20">
            <div className="flex items-center gap-3 text-zinc-400">
                {/* Mobile Sidebar Toggle */}
                <div
                    onClick={onToggleLeftSidebar || toggleLeftSidebar}
                    className="xl:cursor-default cursor-pointer xl:pointer-events-none hover:text-zinc-600 transition-colors"
                >
                    <Menu size={18} className="text-zinc-400" />
                </div>
                <span className="text-[13px] text-zinc-400 font-normal">{breadcrumb}</span>
            </div>

            <div className="flex items-center gap-5">
                <div className="relative cursor-pointer hover:text-zinc-600 transition-colors">
                    <Bell size={18} className="text-zinc-400" />
                    <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-red-500 rounded-full border border-white translate-x-0.5 -translate-y-0.5"></div>
                </div>
                {/* Right Sidebar Toggle for Mobile */}
                <div
                    className="hover:text-zinc-600 transition-colors cursor-pointer"
                    onClick={onToggleRightSidebar || toggleRightSidebar}
                >
                    <Layout size={18} className="text-zinc-400" />
                </div>
            </div>
        </div>
    );
};
