'use client';

/**
 * MessagesPage — Root orchestrator.
 *
 * WhatsApp-style behaviour:
 * - No conversation is auto-opened on load.
 * - Clicking a conversation opens it.
 * - Clicking the same conversation again closes it (toggles).
 * - Mobile: full-screen list → full-screen chat (back collapses).
 * - Desktop: list always visible; right panel slides in/out smoothly.
 */

import React, { useState, useCallback, memo, useEffect } from 'react';
import { Menu, Bell, Layout } from 'lucide-react';
import { useMessages } from '../hooks/useMessages';
import ConversationList from './ConversationList';
import ChatPanel from './ChatPanel';

const MessagesPage = memo(function MessagesPage() {
    const hook = useMessages();

    // Mobile — true when a conversation is open and we show the chat panel full-screen
    const [mobileShowChat, setMobileShowChat] = useState(false);

    /**
     * Handles a conversation row click.
     * - If it's a new conversation: open it.
     * - If it's the same one already open: close (deselect) it, just like WhatsApp.
     */
    const handleSelectConversation = useCallback(
        (id: string) => {
            const isClosing = hook.activeConversationId === id;
            hook.selectConversation(id); // hook's own toggle logic handles state

            if (isClosing) {
                // Closing → collapse on mobile
                setMobileShowChat(false);
            } else {
                // Opening → reveal chat panel on mobile
                setMobileShowChat(true);
            }
        },
        [hook]
    );

    /** Mobile back button — close the chat, return to list */
    const handleBackToList = useCallback(() => {
        setMobileShowChat(false);
        // Also deselect so the list clears the highlight (feels clean)
        if (hook.activeConversationId) {
            hook.selectConversation(hook.activeConversationId);
        }
    }, [hook]);

    // Sync: if hook deselects externally (e.g. tab switch), collapse mobile view too
    useEffect(() => {
        if (!hook.activeConversationId) setMobileShowChat(false);
    }, [hook.activeConversationId]);

    const isChatOpen = !!hook.activeConversationId;
    const activeName = hook.activeConversation?.user.name;

    return (
        <div className="flex flex-col flex-1 h-full min-h-0 bg-white overflow-hidden">

            {/* ── Top Bar ── */}
            <TopBar activeName={activeName} />

            {/* ── Two-panel layout ── */}
            <div className="flex flex-1 min-h-0 overflow-hidden border-t border-zinc-100">

                {/* ── LEFT: Conversation List ─────────────────────────── */}
                {/*
          Mobile:  visible when chat is NOT open (full width)
          Desktop: always visible, fixed width
        */}
                <div
                    className={`
            flex flex-col h-full border-r border-zinc-200 bg-white shrink-0
            transition-all duration-300
            w-full md:w-[360px] lg:w-[390px] xl:w-[420px]
            ${mobileShowChat ? 'hidden md:flex' : 'flex'}
          `}
                >
                    <ConversationList
                        conversations={hook.conversations}
                        activeConversationId={hook.activeConversationId}
                        activeTab={hook.activeTab}
                        searchQuery={hook.searchQuery}
                        isLoading={hook.isLoadingConversations}
                        error={hook.conversationsError}
                        onTabChange={hook.setActiveTab}
                        onSearchChange={hook.setSearchQuery}
                        onSelectConversation={handleSelectConversation}
                        onRetry={hook.retryConversations}
                    />
                </div>

                {/* ── RIGHT: Chat Panel or Empty State ───────────────── */}
                {/*
          Mobile:  visible only when chat is open (full width)
          Desktop: always rendered; smoothly expands/collapses with the chat content
        */}
                <div
                    className={`
            flex-1 flex flex-col h-full min-w-0 relative overflow-hidden
            ${mobileShowChat ? 'flex' : 'hidden md:flex'}
          `}
                >
                    {/* Chat panel — fade in/out */}
                    <div
                        className={`
              absolute inset-0 flex flex-col
              transition-all duration-300 ease-in-out
              ${isChatOpen
                                ? 'opacity-100 translate-x-0 pointer-events-auto'
                                : 'opacity-0 translate-x-4 pointer-events-none'
                            }
            `}
                    >
                        <ChatPanel
                            conversation={hook.activeConversation}
                            messages={hook.messages}
                            isLoadingMessages={hook.isLoadingMessages}
                            isSending={hook.isSending}
                            isTyping={hook.isTyping}
                            messagesError={hook.messagesError}
                            onSendMessage={hook.handleSendMessage}
                            onRetryMessages={hook.retryMessages}
                            onBack={handleBackToList}
                        />
                    </div>

                    {/* Empty state — fade in/out when no chat is open */}
                    <div
                        className={`
              absolute inset-0 flex flex-col
              transition-all duration-300 ease-in-out
              ${isChatOpen
                                ? 'opacity-0 -translate-x-4 pointer-events-none'
                                : 'opacity-100 translate-x-0 pointer-events-auto'
                            }
            `}
                    >
                        <EmptyChatState />
                    </div>
                </div>

            </div>
        </div>
    );
});

// ─── Top Bar ─────────────────────────────────────────────────

const TopBar = memo(function TopBar({ activeName }: { activeName?: string }) {
    return (
        <div className="relative h-[54px] flex items-center justify-between px-4 md:px-6 shrink-0 bg-white z-20">
            <div className="flex items-center gap-3 min-w-0">
                <div className="xl:cursor-default cursor-pointer xl:pointer-events-none text-zinc-400 hover:text-zinc-600 transition-colors shrink-0">
                    <Menu size={18} />
                </div>
                <svg className="w-4 h-4 text-zinc-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <div className="flex items-center gap-1.5 min-w-0" style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
                    <span className="text-[13px] text-zinc-400 font-medium whitespace-nowrap">
                        Message
                    </span>
                    {activeName && (
                        <>
                            <svg className="w-3 h-3 text-zinc-300 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                            <span
                                className="text-[13px] font-semibold text-zinc-700 truncate"
                                style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
                            >
                                {activeName}
                            </span>
                        </>
                    )}
                </div>
            </div>
            <div className="flex items-center gap-4 shrink-0">
                <div className="relative cursor-pointer hover:text-zinc-600 transition-colors">
                    <Bell size={18} className="text-zinc-400" />
                    <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-red-500 rounded-full border border-white translate-x-0.5 -translate-y-0.5" />
                </div>
                <div className="cursor-pointer hover:text-zinc-600 transition-colors">
                    <Layout size={18} className="text-zinc-400" />
                </div>
            </div>
        </div>
    );
});

// ─── Empty / Welcome State ───────────────────────────────────

const EmptyChatState = memo(function EmptyChatState() {
    return (
        <div className="flex-1 flex flex-col items-center justify-center text-center px-8 select-none"
            style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #f4f4f5 1px, transparent 0)', backgroundSize: '24px 24px' }}
        >
            {/* Icon */}
            <div className="w-20 h-20 rounded-3xl bg-white border border-zinc-100 shadow-md flex items-center justify-center mb-5">
                <svg className="w-9 h-9 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
            </div>
            {/* Heading */}
            <h3
                style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
                className="text-[17px] font-bold text-zinc-700 mb-2"
            >
                Your messages
            </h3>
            {/* Subtext */}
            <p
                style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                className="text-[13px] text-zinc-400 max-w-[240px] leading-relaxed"
            >
                Select a conversation from the list to start chatting, or click an open chat to close it.
            </p>
            {/* Tip pill */}
            <div className="flex items-center gap-1.5 mt-5 px-3.5 py-2 bg-white border border-zinc-100 rounded-full shadow-sm">
                <svg className="w-3.5 h-3.5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span
                    style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                    className="text-[11.5px] text-zinc-400 font-medium"
                >
                    Click any conversation to open · Click again to close
                </span>
            </div>
        </div>
    );
});

export default MessagesPage;
