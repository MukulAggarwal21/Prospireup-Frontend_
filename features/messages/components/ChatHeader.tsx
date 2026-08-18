'use client';

import React, { memo } from 'react';
import Image from 'next/image';
import type { Conversation } from '@/features/messages/types/messages.types';

interface ChatHeaderProps {
    conversation: Conversation | null;
    onBack: () => void;
}

const ChatHeader = memo(function ChatHeader({ conversation, onBack }: ChatHeaderProps) {
    if (!conversation) {
        return <div className="h-[52px] border-b border-zinc-100 shrink-0 bg-white" />;
    }

    const { user } = conversation;
    const isOnline = user.presence === 'online';
    const presenceLabel =
        user.presence === 'online' ? 'Online' :
            user.presence === 'away' ? 'Away' : 'Offline';

    const presenceColor =
        user.presence === 'online' ? 'text-emerald-500' :
            user.presence === 'away' ? 'text-amber-500' : 'text-zinc-400';

    const dotColor =
        user.presence === 'online' ? 'bg-emerald-500' :
            user.presence === 'away' ? 'bg-amber-400' : 'bg-zinc-300';

    return (
        <div className="h-[59px] overflow-hidden flex items-center justify-between px-4 md:px-5 border-b border-zinc-100 shrink-0 bg-white">

            {/* Left: Back (mobile) + Avatar + Info */}
            <div className="flex items-center gap-2.5">
                {/* Mobile back */}
                <button
                    onClick={onBack}
                    aria-label="Back to conversations"
                    className="flex md:hidden items-center justify-center w-8 h-8 rounded-lg text-zinc-500 hover:bg-zinc-100 transition-colors -ml-1 shrink-0"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                {/* Avatar */}
                <div className="relative shrink-0">
                    <div className="w-[34px] h-[34px] rounded-full overflow-hidden bg-zinc-100 ring-[1.5px] ring-zinc-200">
                        <Image
                            src={user.avatarUrl}
                            alt={user.name}
                            width={34}
                            height={34}
                            className="w-full h-full object-cover"
                            unoptimized
                        />
                    </div>
                    <span
                        className={`absolute bottom-0 right-0 w-2 h-2 ${dotColor} rounded-full border-2 border-white`}
                    />
                </div>

                {/* Name + Status */}
                <div>
                    <h3
                        style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
                        className="text-[14px] font-bold text-zinc-900 leading-tight"
                    >
                        {user.name}
                    </h3>
                    <p
                        style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                        className={`flex items-center gap-1 text-[11px] font-medium leading-tight mt-0.5 ${presenceColor}`}
                    >
                        <span className={`w-1.5 h-1.5 rounded-full ${dotColor} inline-block`} />
                        {presenceLabel}
                        <span className="text-zinc-300 mx-0.5">·</span>
                        <span className="text-zinc-400 font-normal">{user.username}</span>
                    </p>
                </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-0.5">
                {/* Video call */}
                <ActionIconBtn aria-label="Video call">
                    <svg className="w-[16px] h-[16px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.894L15 14M4 8a2 2 0 012-2h9a2 2 0 012 2v8a2 2 0 01-2 2H6a2 2 0 01-2-2V8z" />
                    </svg>
                </ActionIconBtn>
                {/* Phone */}
                <ActionIconBtn aria-label="Voice call">
                    <svg className="w-[16px] h-[16px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                </ActionIconBtn>
                {/* View Profile */}
                <button
                    aria-label="View profile"
                    style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
                    className="px-3.5 py-1.5 text-[12px] font-semibold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 active:scale-[0.97] transition-all shadow-sm shadow-indigo-200 mx-1"
                >
                    View Profile
                </button>
                {/* More  */}
                <ActionIconBtn aria-label="More options">
                    <svg className="w-[14px] h-[14px]" fill="currentColor" viewBox="0 0 16 16">
                        <circle cx="8" cy="3" r="1.5" />
                        <circle cx="8" cy="8" r="1.5" />
                        <circle cx="8" cy="13" r="1.5" />
                    </svg>
                </ActionIconBtn>
            </div>
        </div>
    );
});

const ActionIconBtn = memo(function ActionIconBtn({
    children,
    'aria-label': ariaLabel,
}: {
    children: React.ReactNode;
    'aria-label': string;
}) {
    return (
        <button
            aria-label={ariaLabel}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 transition-all active:scale-95"
        >
            {children}
        </button>
    );
});

export default ChatHeader;
