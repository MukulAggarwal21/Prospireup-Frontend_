'use client';

/**
 * MessageSkeleton — Skeleton loader for the chat messages area.
 */

import React, { memo } from 'react';

const MessageSkeleton = memo(function MessageSkeleton() {
    return (
        <div className="flex flex-col gap-4 animate-pulse" aria-label="Loading messages" aria-busy="true">
            {/* Date divider skeleton */}
            <div className="flex justify-center my-2">
                <div className="h-5 w-24 bg-zinc-100 rounded-full" />
            </div>

            {/* Received message */}
            <div className="flex justify-start">
                <div className="flex flex-col gap-1 max-w-[60%]">
                    <div className="h-14 bg-zinc-100 rounded-2xl rounded-bl-sm w-[280px]" />
                    <div className="h-2.5 bg-zinc-100 rounded w-12" />
                </div>
            </div>

            {/* Received file */}
            <div className="flex justify-start">
                <div className="flex flex-col gap-1">
                    <div className="h-16 bg-zinc-100 rounded-2xl rounded-bl-sm w-[220px]" />
                    <div className="h-2.5 bg-zinc-100 rounded w-12" />
                </div>
            </div>

            {/* Date divider */}
            <div className="flex justify-center my-2">
                <div className="h-5 w-16 bg-zinc-100 rounded-full" />
            </div>

            {/* Sent messages */}
            <div className="flex justify-end">
                <div className="flex flex-col items-end gap-1 max-w-[60%]">
                    <div className="h-20 bg-indigo-50 rounded-2xl rounded-br-sm w-[300px]" />
                    <div className="h-2.5 bg-zinc-100 rounded w-14" />
                </div>
            </div>

            {/* Sent audio */}
            <div className="flex justify-end">
                <div className="flex flex-col items-end gap-1">
                    <div className="h-14 bg-indigo-50 rounded-2xl rounded-br-sm w-[260px]" />
                    <div className="h-2.5 bg-zinc-100 rounded w-16" />
                </div>
            </div>
        </div>
    );
});

export default MessageSkeleton;
