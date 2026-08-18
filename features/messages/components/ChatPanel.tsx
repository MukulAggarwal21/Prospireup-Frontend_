'use client';

import React, { memo, useRef, useEffect } from 'react';
import ChatHeader from './ChatHeader';
import MessageBubble from './MessageBubble';
import MessageInput from './MessageInput';
import TypingIndicator from './TypingIndicator';
import MessageSkeleton from './MessageSkeleton';
import type { Conversation, Message, MessageType } from '@/features/messages/types/messages.types';

interface ChatPanelProps {
    conversation: Conversation | null;
    messages: Message[];
    isLoadingMessages: boolean;
    isSending: boolean;
    isTyping: boolean;
    messagesError: string | null;
    onSendMessage: (payload: { content: string; type: MessageType; attachment?: File }) => Promise<void>;
    onRetryMessages: () => void;
    onBack: () => void;
}

function groupMessagesByDate(messages: Message[]): Array<{ dateLabel: string; messages: Message[] }> {
    const groups: Map<string, Message[]> = new Map();
    for (const msg of messages) {
        const d = new Date(msg.timestamp);
        const now = new Date();
        const isToday =
            d.getDate() === now.getDate() &&
            d.getMonth() === now.getMonth() &&
            d.getFullYear() === now.getFullYear();
        const label = isToday
            ? 'Today'
            : d.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' });
        if (!groups.has(label)) groups.set(label, []);
        groups.get(label)!.push(msg);
    }
    return Array.from(groups.entries()).map(([dateLabel, messages]) => ({ dateLabel, messages }));
}

const ChatPanel = memo(function ChatPanel({
    conversation,
    messages,
    isLoadingMessages,
    isSending,
    isTyping,
    messagesError,
    onSendMessage,
    onRetryMessages,
    onBack,
}: ChatPanelProps) {
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!scrollRef.current) return;
        scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }, [messages.length, isTyping]);

    const grouped = groupMessagesByDate(messages);

    return (
        <div className="flex flex-col h-full min-h-0 bg-white">

            {/* Header */}
            <ChatHeader conversation={conversation} onBack={onBack} />

            {/* Messages scroll area */}
            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto no-scrollbar px-4 md:px-5 py-4"
                role="log"
                aria-label="Message history"
                aria-live="polite"
                style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #f4f4f5 1px, transparent 0)', backgroundSize: '24px 24px' }}
            >
                {isLoadingMessages ? (
                    <MessageSkeleton />
                ) : messagesError ? (
                    <MessagesError message={messagesError} onRetry={onRetryMessages} />
                ) : messages.length === 0 ? (
                    <NoMessagesState name={conversation?.user.name} />
                ) : (
                    <>
                        {grouped.map(({ dateLabel, messages: groupMsgs }) => (
                            <div key={dateLabel}>
                                <DateDivider label={dateLabel} />
                                {groupMsgs.map((msg) => (
                                    <MessageBubble key={msg.id} message={msg} />
                                ))}
                            </div>
                        ))}
                        {isTyping && <TypingIndicator />}
                    </>
                )}
            </div>

            {/* Input */}
            <div className="shrink-0 border-t border-zinc-100 bg-white">
                <MessageInput
                    isSending={isSending}
                    disabled={!conversation || isLoadingMessages}
                    onSend={onSendMessage}
                />
            </div>
        </div>
    );
});

// ─── Date Divider ─────────────────────────────────────────────

const DateDivider = memo(function DateDivider({ label }: { label: string }) {
    return (
        <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-zinc-200" />
            <span
                style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                className="text-[11.5px] text-zinc-400 font-semibold px-3 py-1 bg-white rounded-full border border-zinc-200 leading-none tracking-wide uppercase whitespace-nowrap shadow-sm"
            >
                {label}
            </span>
            <div className="flex-1 h-px bg-zinc-200" />
        </div>
    );
});

// ─── States ───────────────────────────────────────────────────

const MessagesError = memo(function MessagesError({
    message, onRetry,
}: { message: string; onRetry: () => void }) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center py-12">
            <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mb-3">
                <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126z" />
                </svg>
            </div>
            <p style={{ fontFamily: 'var(--font-inter)' }} className="text-[13px] text-zinc-500 mb-3">{message}</p>
            <button onClick={onRetry} className="text-[12px] font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">
                Retry
            </button>
        </div>
    );
});

const NoMessagesState = memo(function NoMessagesState({ name }: { name?: string }) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center py-12">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center mb-3 shadow-sm">
                <svg className="w-7 h-7 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
            </div>
            <p style={{ fontFamily: 'var(--font-outfit)' }} className="text-[14px] font-semibold text-zinc-600 mb-1">
                {name ? `Say hello to ${name}!` : 'No messages yet'}
            </p>
            <p style={{ fontFamily: 'var(--font-inter)' }} className="text-[12px] text-zinc-400">
                Your messages are end-to-end secure.
            </p>
        </div>
    );
});

export default ChatPanel;
