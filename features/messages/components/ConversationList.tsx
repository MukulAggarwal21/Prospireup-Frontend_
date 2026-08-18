'use client';

import React, { memo, useCallback } from 'react';
import ConversationItem from './ConversationItem';
import type { Conversation, ConversationTab } from '@/features/messages/types/messages.types';

interface ConversationListProps {
    conversations: Conversation[];
    activeConversationId: string | null;
    activeTab: ConversationTab;
    searchQuery: string;
    isLoading: boolean;
    error: string | null;
    onTabChange: (tab: ConversationTab) => void;
    onSearchChange: (q: string) => void;
    onSelectConversation: (id: string) => void;
    onRetry: () => void;
}

const ConversationList = memo(function ConversationList({
    conversations,
    activeConversationId,
    activeTab,
    searchQuery,
    isLoading,
    error,
    onTabChange,
    onSearchChange,
    onSelectConversation,
    onRetry,
}: ConversationListProps) {
    const handleSearchChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => onSearchChange(e.target.value),
        [onSearchChange]
    );

    return (
        <div className="flex flex-col h-full bg-white">

            {/* ── Header ── */}
            <div className="px-4 pt-3.5 pb-3 shrink-0">
                {/* Title row */}
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                        <h2
                            style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
                            className="text-[22px] font-bold text-zinc-900 tracking-tight leading-none"
                        >
                            Messages
                        </h2>
                        <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-zinc-900 text-white text-[10px] font-bold leading-none tabular-nums">
                            29
                        </span>
                    </div>

                    {/* Tab Toggle */}
                    <div className="flex items-center gap-0.5 bg-zinc-100 rounded-xl p-1">
                        <TabButton label="Job" active={activeTab === 'job'} onClick={() => onTabChange('job')} />
                        <TabButton label="Freelance" active={activeTab === 'freelance'} onClick={() => onTabChange('freelance')} />
                    </div>
                </div>

                {/* Search */}
                <div className="relative">
                    <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none">
                        <svg className="w-[15px] h-[15px] text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <input
                        type="search"
                        placeholder="Search conversations..."
                        value={searchQuery}
                        onChange={handleSearchChange}
                        aria-label="Search conversations"
                        style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                        className="w-full pl-10 pr-4 py-2.5 text-[13px] font-medium text-zinc-700 placeholder-zinc-400 bg-zinc-50 border border-zinc-200 rounded-xl outline-none focus:bg-white focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100/80 transition-all"
                    />
                </div>
            </div>

            {/* ── List ── */}
            <div className="flex-1 overflow-y-auto no-scrollbar px-2">
                {isLoading ? (
                    <ConversationSkeletons />
                ) : error ? (
                    <ErrorState message={error} onRetry={onRetry} />
                ) : conversations.length === 0 ? (
                    <EmptyState hasSearch={!!searchQuery} />
                ) : (
                    <div className="flex flex-col gap-0.5 pb-2">
                        {conversations.map((conv) => (
                            <ConversationItem
                                key={conv.id}
                                conversation={conv}
                                isActive={conv.id === activeConversationId}
                                onClick={onSelectConversation}
                            />
                        ))}
                    </div>
                )}
            </div>


        </div>
    );
});

// ─── Tab Button ───────────────────────────────────────────────

const TabButton = memo(function TabButton({
    label, active, onClick,
}: { label: string; active: boolean; onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            aria-pressed={active}
            style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
            className={`px-3.5 py-1.5 text-[12px] font-semibold rounded-lg transition-all duration-150 select-none ${active
                ? 'bg-white text-zinc-900 shadow-sm shadow-zinc-200/80'
                : 'text-zinc-500 hover:text-zinc-800'
                }`}
        >
            {label}
        </button>
    );
});

// ─── Skeletons ────────────────────────────────────────────────

const ConversationSkeletons = memo(function ConversationSkeletons() {
    return (
        <div className="flex flex-col gap-0.5 py-1 animate-pulse px-2">
            {Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3 px-3 py-3.5 rounded-xl">
                    <div className="w-9 h-9 rounded-full bg-zinc-100 shrink-0" />
                    <div className="flex-1 flex flex-col gap-1.5">
                        <div className="h-2.5 bg-zinc-100 rounded-full w-[50%]" />
                        <div className="h-2 bg-zinc-100 rounded-full w-[72%]" />
                    </div>
                    <div className="h-2 bg-zinc-100 rounded-full w-6 shrink-0" />
                </div>
            ))}
        </div>
    );
});

// ─── States ───────────────────────────────────────────────────

const ErrorState = memo(function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
    return (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
            <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center mb-3">
                <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126z" />
                </svg>
            </div>
            <p className="text-[13px] text-zinc-500 mb-3">{message}</p>
            <button onClick={onRetry} className="text-[12px] font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">
                Try again
            </button>
        </div>
    );
});

const EmptyState = memo(function EmptyState({ hasSearch }: { hasSearch: boolean }) {
    return (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
            <div className="w-10 h-10 rounded-full bg-zinc-50 flex items-center justify-center mb-3">
                <svg className="w-5 h-5 text-zinc-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
            </div>
            <p className="text-[13px] text-zinc-400">
                {hasSearch ? 'No results found.' : 'No conversations yet.'}
            </p>
        </div>
    );
});

export default ConversationList;
