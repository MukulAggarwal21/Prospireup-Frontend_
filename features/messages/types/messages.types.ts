/**
 * Message Feature — Type Definitions
 * All domain types for the messaging system.
 */

export type MessageType = 'text' | 'file' | 'audio' | 'image';
export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read' | 'failed';
export type ConversationTab = 'job' | 'freelance';
export type UserPresence = 'online' | 'offline' | 'away';

// ─── Message ────────────────────────────────────────────────

export interface MessageAttachment {
    id: string;
    name: string;
    size: string;
    type: 'document' | 'image';
    url: string;
    extension: string;
}

export interface AudioMessage {
    duration: string; // formatted "MM:SS"
    url: string;
    waveform: number[]; // normalized 0-1 amplitudes for visualization
}

export interface Message {
    id: string;
    conversationId: string;
    senderId: string;
    content: string;
    type: MessageType;
    status: MessageStatus;
    timestamp: string; // ISO string
    formattedTime: string; // e.g. "10:25"
    attachment?: MessageAttachment;
    audio?: AudioMessage;
    isOwn: boolean; // true = sent by current user
}

// ─── Conversation ────────────────────────────────────────────

export interface ConversationUser {
    id: string;
    name: string;
    username: string;
    avatarUrl: string;
    presence: UserPresence;
    unreadCount?: number;
}

export interface Conversation {
    id: string;
    user: ConversationUser;
    lastMessage: string;
    lastMessageTime: string; // formatted "HH:MM"
    unreadCount: number;
    tab: ConversationTab;
}

// ─── API Payloads & Responses ────────────────────────────────

export interface SendMessagePayload {
    conversationId: string;
    content: string;
    type: MessageType;
    attachment?: File;
}

export interface FetchMessagesParams {
    conversationId: string;
    page?: number;
    limit?: number;
    tab: ConversationTab;
}

export interface FetchConversationsParams {
    tab: ConversationTab;
    search?: string;
    page?: number;
    limit?: number;
}

export interface ApiResponse<T> {
    success: boolean;
    data: T;
    meta?: {
        page: number;
        limit: number;
        total: number;
        hasMore: boolean;
    };
    error?: string;
}

// ─── UI State ────────────────────────────────────────────────

export interface MessageInputState {
    text: string;
    isRecording: boolean;
    attachedFile: File | null;
    isSending: boolean;
}

export interface MessagesPageState {
    activeTab: ConversationTab;
    activeConversationId: string | null;
    searchQuery: string;
    isTyping: boolean;
}
