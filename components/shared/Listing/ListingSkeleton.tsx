"use client";

import React from "react";

interface ListingSkeletonProps {
    type: "list" | "details";
    count?: number;
}

export const ListingSkeleton: React.FC<ListingSkeletonProps> = ({
    type,
    count = 3
}) => {
    if (type === "list") {
        return (
            <div className="space-y-4">
                {Array.from({ length: count }).map((_, i) => (
                    <div key={i} className="p-3.5 bg-white border border-zinc-100 rounded-xl animate-pulse mb-3">
                        <div className="flex justify-between items-center mb-2.5">
                            <div className="flex items-center gap-2">
                                <div className="w-5 h-5 rounded-full bg-zinc-100" />
                                <div className="w-20 h-2 bg-zinc-100 rounded" />
                            </div>
                            <div className="w-4 h-4 bg-zinc-100 rounded" />
                        </div>
                        <div className="w-2/3 h-5 bg-zinc-100 rounded mb-3" />
                        <div className="grid grid-cols-2 gap-4 mb-3.5">
                            <div className="w-full h-2 bg-zinc-100 rounded" />
                            <div className="w-3/4 h-2 bg-zinc-100 rounded justify-self-end" />
                            <div className="w-2/3 h-2 bg-zinc-100 rounded" />
                            <div className="w-1/2 h-2 bg-zinc-100 rounded justify-self-end" />
                        </div>
                        <div className="flex justify-between items-center pt-1">
                            <div className="flex gap-1.5">
                                <div className="w-7 h-7 rounded-md bg-zinc-100" />
                                <div className="w-7 h-7 rounded-md bg-zinc-100" />
                            </div>
                            <div className="w-24 h-7 rounded-md bg-zinc-100" />
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col animate-pulse">
            <div className="flex justify-between items-center mb-5">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-zinc-100" />
                    <div className="w-28 h-4 bg-zinc-100 rounded" />
                </div>
                <div className="w-8 h-8 bg-zinc-100 rounded-lg" />
            </div>
            <div className="w-2/3 h-8 bg-zinc-100 rounded mb-4" />
            <div className="flex gap-6 mb-10">
                <div className="w-24 h-3 bg-zinc-100 rounded" />
                <div className="w-24 h-3 bg-zinc-100 rounded" />
                <div className="w-24 h-3 bg-zinc-100 rounded" />
                <div className="w-24 h-3 bg-zinc-100 rounded" />
            </div>
            <div className="space-y-6 flex-1">
                <div className="space-y-2">
                    <div className="w-32 h-3 bg-zinc-100 rounded" />
                    <div className="w-full h-12 bg-zinc-100 rounded" />
                </div>
                <div className="space-y-3">
                    <div className="w-32 h-4 bg-zinc-100 rounded" />
                    <div className="w-full h-3 bg-zinc-100 rounded" />
                    <div className="w-full h-3 bg-zinc-100 rounded" />
                    <div className="w-3/4 h-3 bg-zinc-100 rounded" />
                </div>
                <div className="grid grid-cols-2 gap-10">
                    <div className="space-y-2">
                        <div className="w-24 h-3 bg-zinc-100 rounded" />
                        <div className="w-full h-4 bg-zinc-100 rounded" />
                    </div>
                    <div className="space-y-2">
                        <div className="w-24 h-3 bg-zinc-100 rounded" />
                        <div className="w-full h-4 bg-zinc-100 rounded" />
                    </div>
                </div>
            </div>
        </div>
    );
};
