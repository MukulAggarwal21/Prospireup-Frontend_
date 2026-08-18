'use client';

/**
 * useMessages — Data-fetching hook for conversations & messages.
 *
 * Handles:
 * - Fetching conversations (with tab + search)
 * - Fetching messages for active conversation
 * - Sending messages (optimistic update)
 * - Auto-scroll tracking
 * - Skeleton loading states
 */

import {
    useState,
    useEffect,
    useCallback,
    useRef,
    useTransition,
} from 'react';
import {
    fetchConversations,
    fetchMessages,
    sendMessage,
    fetchConversationUser,
    markConversationRead,
} from '../api/messages.api';
import type {
    Conversation,
    ConversationTab,
    Message,
    MessageType,
    SendMessagePayload,
} from '@/features/messages/types/messages.types';

// ─── Types ───────────────────────────────────────────────────

interface UseMessagesReturn {
    // State
    conversations: Conversation[];
    messages: Message[];
    activeConversation: Conversation | null;
    activeConversationId: string | null;
    activeTab: ConversationTab;
    searchQuery: string;
    isLoadingConversations: boolean;
    isLoadingMessages: boolean;
    isSending: boolean;
    isTyping: boolean;
    conversationsError: string | null;
    messagesError: string | null;

    // Actions
    setActiveTab: (tab: ConversationTab) => void;
    setSearchQuery: (q: string) => void;
    selectConversation: (id: string) => void;
    handleSendMessage: (payload: {
        content: string;
        type: MessageType;
        attachment?: File;
    }) => Promise<void>;
    retryMessages: () => void;
    retryConversations: () => void;
}

// ─── Hook ────────────────────────────────────────────────────

export function useMessages(): UseMessagesReturn {
    const [activeTab, setActiveTab] = useState<ConversationTab>('job');
    const [searchQuery, setSearchQuery] = useState('');
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [messages, setMessages] = useState<Message[]>([]);
    const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
    const [activeConversation, setActiveConversation] = useState<Conversation | null>(null);

    const [isLoadingConversations, setIsLoadingConversations] = useState(false);
    const [isLoadingMessages, setIsLoadingMessages] = useState(false);
    const [isSending, setIsSending] = useState(false);
    const [isTyping, setIsTyping] = useState(false);

    const [conversationsError, setConversationsError] = useState<string | null>(null);
    const [messagesError, setMessagesError] = useState<string | null>(null);

    // Debounce ref for search
    const searchDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    // ─── Load Conversations ─────────────────────────────────────

    const loadConversations = useCallback(async (tab: ConversationTab, search: string) => {
        setIsLoadingConversations(true);
        setConversationsError(null);
        try {
            const res = await fetchConversations({ tab, search });
            if (res.success) {
                setConversations(res.data);
                // No auto-selection — user opens chats manually (WhatsApp style)
            } else {
                setConversationsError(res.error ?? 'Unknown error');
            }
        } catch {
            setConversationsError('Failed to load conversations.');
        } finally {
            setIsLoadingConversations(false);
        }
    }, []);

    // ─── Load Messages ──────────────────────────────────────────

    const loadMessages = useCallback(async (conversationId: string) => {
        setIsLoadingMessages(true);
        setMessagesError(null);
        try {
            const [messagesRes, convRes] = await Promise.all([
                fetchMessages({ conversationId, tab: activeTab }),
                fetchConversationUser(conversationId),
            ]);

            if (messagesRes.success) {
                setMessages(messagesRes.data);
            } else {
                setMessagesError(messagesRes.error ?? 'Unknown error');
            }

            if (convRes.success && convRes.data) {
                setActiveConversation(convRes.data);
            }

            // Mark as read silently
            markConversationRead(conversationId).catch(() => undefined);
        } catch {
            setMessagesError('Failed to load messages.');
        } finally {
            setIsLoadingMessages(false);
        }
    }, [activeTab]);

    // ─── Effects ────────────────────────────────────────────────

    // Debounced search
    useEffect(() => {
        if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
        searchDebounceRef.current = setTimeout(() => {
            loadConversations(activeTab, searchQuery);
        }, 300);
        return () => {
            if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
        };
    }, [activeTab, searchQuery, loadConversations]);

    // Load messages when conversation changes
    useEffect(() => {
        if (!activeConversationId) return;
        loadMessages(activeConversationId);
    }, [activeConversationId, loadMessages]);

    // Simulate typing indicator after a message arrives
    useEffect(() => {
        if (messages.length === 0 || isLoadingMessages) return;
        const lastMsg = messages[messages.length - 1];
        if (!lastMsg.isOwn) {
            // Simulate partner typing after delay
            if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
            typingTimeoutRef.current = setTimeout(() => {
                setIsTyping(true);
                typingTimeoutRef.current = setTimeout(() => setIsTyping(false), 2500);
            }, 3000);
        }
        return () => {
            if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [messages.length]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
            if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
        };
    }, []);

    // ─── Actions ─────────────────────────────────────────────────

    /**
     * Toggle-select a conversation (WhatsApp style):
     * - Clicking a new conversation opens it.
     * - Clicking the currently open conversation closes (deselects) it.
     */
    const selectConversation = useCallback((id: string) => {
        setActiveConversationId((prev) => {
            if (prev === id) {
                // Same conversation clicked → close it
                setActiveConversation(null);
                setMessages([]);
                return null;
            }
            // New conversation → clear messages (will reload via effect)
            setMessages([]);
            return id;
        });
    }, []);

    const handleSendMessage = useCallback(
        async (payload: { content: string; type: MessageType; attachment?: File }) => {
            if (!activeConversationId) return;

            const optimisticMsg: Message = {
                id: `optimistic_${Date.now()}`,
                conversationId: activeConversationId,
                senderId: 'current_user',
                content: payload.content,
                type: payload.type,
                status: 'sending',
                timestamp: new Date().toISOString(),
                formattedTime: new Date().toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false,
                }),
                isOwn: true,
            };

            // Optimistic update
            setMessages((prev) => [...prev, optimisticMsg]);
            setIsSending(true);

            try {
                const res = await sendMessage({
                    conversationId: activeConversationId,
                    content: payload.content,
                    type: payload.type,
                    attachment: payload.attachment,
                } as SendMessagePayload);

                if (res.success) {
                    setMessages((prev) =>
                        prev.map((m) => (m.id === optimisticMsg.id ? res.data : m))
                    );
                } else {
                    // Mark optimistic as failed
                    setMessages((prev) =>
                        prev.map((m) =>
                            m.id === optimisticMsg.id ? { ...m, status: 'failed' } : m
                        )
                    );
                }
            } catch {
                setMessages((prev) =>
                    prev.map((m) =>
                        m.id === optimisticMsg.id ? { ...m, status: 'failed' } : m
                    )
                );
            } finally {
                setIsSending(false);
            }
        },
        [activeConversationId]
    );

    const retryMessages = useCallback(() => {
        if (activeConversationId) loadMessages(activeConversationId);
    }, [activeConversationId, loadMessages]);

    const retryConversations = useCallback(() => {
        loadConversations(activeTab, searchQuery);
    }, [activeTab, searchQuery, loadConversations]);

    const handleSetActiveTab = useCallback((tab: ConversationTab) => {
        setActiveTab(tab);
        setActiveConversationId(null);
        setActiveConversation(null);
        setMessages([]);
    }, []);

    return {
        conversations,
        messages,
        activeConversation,
        activeConversationId,
        activeTab,
        searchQuery,
        isLoadingConversations,
        isLoadingMessages,
        isSending,
        isTyping,
        conversationsError,
        messagesError,
        setActiveTab: handleSetActiveTab,
        setSearchQuery,
        selectConversation,
        handleSendMessage,
        retryMessages,
        retryConversations,
    };
}
