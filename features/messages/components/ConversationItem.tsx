'use client';

import React, { memo, useCallback } from 'react';
import Image from 'next/image';
import type { Conversation } from '@/features/messages/types/messages.types';

interface ConversationItemProps {
    conversation: Conversation;
    isActive: boolean;
    onClick: (id: string) => void;
}

const ConversationItem = memo(function ConversationItem({
    conversation,
    isActive,
    onClick,
}: ConversationItemProps) {
    const { user, lastMessage, lastMessageTime, unreadCount } = conversation;
    const handleClick = useCallback(() => onClick(conversation.id), [onClick, conversation.id]);

    const isOnline = user.presence === 'online';
    const badgeCount = unreadCount >= 99 ? '99+' : unreadCount > 0 ? String(unreadCount) : null;

    return (
        <button
            onClick={handleClick}
            aria-current={isActive ? 'true' : undefined}
            aria-label={`Conversation with ${user.name}${unreadCount > 0 ? `, ${unreadCount} unread` : ''}`}
            className={`
        w-full flex items-center gap-3.5 px-3 py-3.5 rounded-xl cursor-pointer
        transition-all duration-150 group select-none text-left outline-none
        focus-visible:ring-2 focus-visible:ring-indigo-300
        ${isActive
                    ? 'bg-indigo-50 border border-indigo-100/80'
                    : 'hover:bg-zinc-50/80 border border-transparent hover:border-zinc-100'
                }
      `}
        >
            {/* Avatar */}
            <div className="relative shrink-0">
                <div className={`w-11 h-11 rounded-full overflow-hidden bg-zinc-100 ring-[1.5px] ${isActive ? 'ring-indigo-200' : 'ring-zinc-200'}`}>
                    <Image
                        src={user.avatarUrl}
                        alt={user.name}
                        width={44}
                        height={44}
                        className="w-full h-full object-cover"
                        unoptimized
                    />
                </div>
                {/* Presence dot */}
                {isOnline && (
                    <span
                        aria-label="Online"
                        className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-[2px] border-white shadow-sm"
                    />
                )}
            </div>

            {/* Text content */}
            <div className="flex-1 min-w-0">
                {/* Name + Time */}
                <div className="flex items-baseline justify-between mb-0.5 gap-1">
                    <span
                        style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
                        className={`text-[14px] font-semibold leading-snug truncate ${isActive ? 'text-indigo-900' : 'text-zinc-800 group-hover:text-zinc-900'
                            }`}
                    >
                        {user.name}
                    </span>
                    <span
                        style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                        className={`text-[11px] font-medium shrink-0 tabular-nums ${isActive ? 'text-indigo-400' : 'text-zinc-400'
                            }`}
                    >
                        {lastMessageTime}
                    </span>
                </div>

                {/* Last message + Badge */}
                <div className="flex items-center justify-between gap-2">
                    <p
                        style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                        className={`text-[12.5px] leading-snug truncate ${unreadCount > 0
                            ? 'text-zinc-700 font-medium'
                            : 'text-zinc-400 font-normal'
                            }`}
                    >
                        {lastMessage}
                    </p>
                    {badgeCount && (
                        <span
                            aria-label={`${badgeCount} unread messages`}
                            className="shrink-0 inline-flex items-center justify-center rounded-full text-[10px] font-bold text-white leading-none bg-indigo-600 min-w-[18px] h-[18px] px-1.5"
                        >
                            {badgeCount}
                        </span>
                    )}
                </div>
            </div>
        </button>
    );
});

export default ConversationItem;
