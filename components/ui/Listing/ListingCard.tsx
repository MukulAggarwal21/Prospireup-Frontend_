"use client";

import React from "react";
import Image from "next/image";
import {
    MapPin,
    Calendar,
    Users,
    Wallet,
    Trash2,
    Edit3,
    Ban,
    Bookmark,
    ChevronRight
} from "lucide-react";
import { ListingItem } from "@/features/jobs/types/jobs.types";

interface ListingCardProps {
    item: ListingItem;
    isActive?: boolean;
    onClick?: () => void;
}
const IconButtonWithTooltip = ({
    children,
    label,
    className = "",
}: {
    children: React.ReactNode;
    label: string;
    className?: string;
}) => {
    return (
        <div className="relative group">
            <button
                className={`p-1.5 rounded-md transition-colors ${className}`}
            >
                {children}
            </button>

            {/* Tooltip */}
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 
                       whitespace-nowrap text-[11px] 
                       bg-gray-500 text-white px-2 py-1 rounded-md font-medium
                       opacity-0 group-hover:opacity-100
                       transition-opacity duration-200 pointer-events-none">
                {label}
            </span>
        </div>
    );
};

export const ListingCard: React.FC<ListingCardProps> = ({
    item,
    isActive,
    onClick
}) => {
    return (
        <div
            onClick={onClick}
            className={`
        relative p-3.5 rounded-lg border transition-all duration-300 cursor-pointer mb-3 w-full
        ${isActive
                    ? "bg-white border-zinc-400 shadow-[0_2px_10px_rgba(0,0,0,0.04)]"
                    : "bg-white border-zinc-200 hover:border-zinc-300"
                }
      `}
        >
            <div className="flex justify-between items-center mb-2.5">
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-zinc-900 flex items-center justify-center overflow-hidden shrink-0">
                        <img
                            src={item.logo}
                            alt={item.companyName}
                            className="w-full h-full object-cover invert"
                        />
                    </div>
                    <span className="text-zinc-400 text-[11px] font-semibold uppercase tracking-tight font-outfit">{item.companyName}</span>
                </div>
                <button className="text-zinc-300 hover:text-zinc-900 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="gray" stroke="#969598ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bookmark-icon lucide-bookmark"><path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"/></svg>
                    {/* <Bookmark size={15} className={isActive ? "fill-blue-800 stroke-zinc-900" : ""} /> */}
                </button>
            </div>

            <h3 className="text-[18px] font-bold text-zinc-900 mb-2.5 leading-snug font-outfit">{item.title}</h3>

            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 mb-4">
                <div className="flex items-center gap-1.5 text-zinc-500 text-[12px]">
                    <MapPin size={14} className="shrink-0" />
                    <span className="truncate">{item.location}</span>
                </div>
                <div className="flex items-center gap-1.5 text-zinc-500 text-[12px]   ">
                    <Wallet size={14} className="shrink-0" />
                    {item.salary}
                </div>
                <div className="flex items-center gap-1.5 text-zinc-500 text-[12px]">
                    <Calendar size={14} className="shrink-0" />
                    <span>{item.date}</span>
                </div>
                <div className="flex items-center gap-1.5 text-zinc-500 text-[12px] ">
                    <Users size={14} className="shrink-0" />
                    <span>{item.applicantCount}</span>
                </div>
            </div>

            <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-1">
                    <IconButtonWithTooltip
                        label="Delete"
                        className="text-red-500 hover:bg-red-50"
                    >
                        <Trash2 size={18} />
                    </IconButtonWithTooltip>
                    <IconButtonWithTooltip
                        label="Edit"
                        className="text-zinc-400 hover:bg-zinc-100"
                    >
                        <Edit3 size={18} />
                    </IconButtonWithTooltip>
                    <IconButtonWithTooltip
                        label="Unpublish"
                        className="text-zinc-400 hover:bg-zinc-100"
                    >
                        <Ban size={18} />
                    </IconButtonWithTooltip>
                </div>
                <button className="px-3.5 py-1.5 text-[12px] font-bold text-indigo-700 border border-indigo-700 rounded-md hover:bg-indigo-700 hover:text-white transition-all duration-200">
                    View Applicant
                </button>
            </div>
        </div>
    );
};
