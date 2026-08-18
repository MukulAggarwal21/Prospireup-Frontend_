/**
 * Message Service — API Layer
 *
 * All data flows through this service.
 * To connect real APIs: replace mock implementations with fetch/axios calls.
 * The UI layer never needs to change — only this file.
 *
 * Replace API_BASE_URL via .env.local:
 *   NEXT_PUBLIC_API_BASE_URL=https://api.yourbackend.com
 */

import type {
    ApiResponse,
    Conversation,
    ConversationTab,
    FetchConversationsParams,
    FetchMessagesParams,
    Message,
    SendMessagePayload,
} from '@/features/messages/types/messages.types';

// ─── Config ──────────────────────────────────────────────────

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? '';
const DEFAULT_DELAY_MS = 450;

const delay = (ms: number = DEFAULT_DELAY_MS) =>
    new Promise((resolve) => setTimeout(resolve, ms));

// ─── Realistic Portrait Photos (randomuser.me) ──────────────
// Hand-picked IDs: men/women in Indian & American portraits.
// Format: https://randomuser.me/api/portraits/{gender}/{id}.jpg

/** Shorthand builder for randomuser.me portrait URLs */
const p = (gender: 'men' | 'women', id: number) =>
    `https://randomuser.me/api/portraits/${gender}/${id}.jpg`;

// ─── Mock Data ───────────────────────────────────────────────

const MOCK_CONVERSATIONS_JOB: Conversation[] = [
    {
        // 🇮🇳 Indian male — dark hair, professional look
        id: 'conv_j_001',
        user: { id: 'u_001', name: 'Aarav Mehta', username: '@aarav_mehta', avatarUrl: p('men', 76), presence: 'online' },
        lastMessage: 'Enter your message description here...',
        lastMessageTime: '12:25',
        unreadCount: 0,
        tab: 'job',
    },
    {
        // 🇺🇸 American male — Jerome White
        id: 'conv_j_002',
        user: { id: 'u_002', name: 'Jerome White', username: '@jerome_white', avatarUrl: p('men', 5), presence: 'offline' },
        lastMessage: 'Enter your message description here...',
        lastMessageTime: '12:25',
        unreadCount: 0,
        tab: 'job',
    },
    {
        // 🇮🇳 Indian female — professional
        id: 'conv_j_003',
        user: { id: 'u_003', name: 'Ananya Singh', username: '@ananya_singh', avatarUrl: p('women', 44), presence: 'offline' },
        lastMessage: 'Enter your message description here...',
        lastMessageTime: '12:25',
        unreadCount: 999,
        tab: 'job',
    },
    {
        // 🇺🇸 American female — Madison McGray
        id: 'conv_j_004',
        user: { id: 'u_004', name: 'Madison McGray', username: '@madison_mc', avatarUrl: p('women', 14), presence: 'online' },
        lastMessage: 'Enter your message description here...',
        lastMessageTime: '12:25',
        unreadCount: 0,
        tab: 'job',
    },
    {
        // 🇮🇳 Indian female — active conversation (McKinsey Vermillion)
        id: 'conv_j_005',
        user: { id: 'u_005', name: 'Priya Vermillion', username: '@azusanakano_1997', avatarUrl: p('women', 65), presence: 'online' },
        lastMessage: 'Enter your message description here...',
        lastMessageTime: '12:25',
        unreadCount: 8,
        tab: 'job',
    },
    {
        // 🇺🇸 American female — Saylor
        id: 'conv_j_006',
        user: { id: 'u_006', name: 'Saylor Twift', username: '@saylor_twift', avatarUrl: p('women', 38), presence: 'offline' },
        lastMessage: 'Enter your message description here...',
        lastMessageTime: '12:25',
        unreadCount: 0,
        tab: 'job',
    },
    {
        // 🇮🇳 Indian female — Esmeralda
        id: 'conv_j_007',
        user: { id: 'u_007', name: 'Kavya Reddy', username: '@kavya_r', avatarUrl: p('women', 53), presence: 'offline' },
        lastMessage: 'Enter your message description here...',
        lastMessageTime: '12:25',
        unreadCount: 0,
        tab: 'job',
    },
    {
        // 🇺🇸 American male — Barack (Oarack Babama)
        id: 'conv_j_008',
        user: { id: 'u_008', name: 'Oarack Babama', username: '@oarack_b', avatarUrl: p('men', 88), presence: 'online' },
        lastMessage: 'Enter your message description here...',
        lastMessageTime: '12:25',
        unreadCount: 7,
        tab: 'job',
    },
];

const MOCK_CONVERSATIONS_FREELANCE: Conversation[] = [
    {
        // 🇮🇳 Indian male — Rahul Sharma
        id: 'conv_f_001',
        user: { id: 'u_010', name: 'Rahul Sharma', username: '@rahul_s', avatarUrl: p('men', 81), presence: 'online' },
        lastMessage: 'Can you share the GST documents?',
        lastMessageTime: '11:42',
        unreadCount: 3,
        tab: 'freelance',
    },
    {
        // 🇮🇳 Indian female — Priya Patel
        id: 'conv_f_002',
        user: { id: 'u_011', name: 'Priya Patel', username: '@priya_p', avatarUrl: p('women', 47), presence: 'away' },
        lastMessage: 'The audit report is done.',
        lastMessageTime: '10:15',
        unreadCount: 0,
        tab: 'freelance',
    },
    {
        // 🇮🇳 Indian male — Arjun Mehta
        id: 'conv_f_003',
        user: { id: 'u_012', name: 'Arjun Mehta', username: '@arjun_m', avatarUrl: p('men', 68), presence: 'offline' },
        lastMessage: "Please review BHEL's financials.",
        lastMessageTime: '09:30',
        unreadCount: 0,
        tab: 'freelance',
    },
    {
        // 🇺🇸 American male — Tyler Brooks
        id: 'conv_f_004',
        user: { id: 'u_013', name: 'Tyler Brooks', username: '@tyler_b', avatarUrl: p('men', 33), presence: 'online' },
        lastMessage: 'Looking forward to the meeting.',
        lastMessageTime: '08:55',
        unreadCount: 1,
        tab: 'freelance',
    },
    {
        // 🇺🇸 American female — Emma Carter
        id: 'conv_f_005',
        user: { id: 'u_014', name: 'Emma Carter', username: '@emma_c', avatarUrl: p('women', 29), presence: 'offline' },
        lastMessage: 'Sent the revised proposal.',
        lastMessageTime: '08:00',
        unreadCount: 0,
        tab: 'freelance',
    },
];

const generateWaveform = (length: number): number[] =>
    Array.from({ length }, () => Math.random() * 0.8 + 0.1);

const MOCK_MESSAGES: Record<string, Message[]> = {
    conv_j_005: [
        {
            id: 'msg_001',
            conversationId: 'conv_j_005',
            senderId: 'u_005',
            content: "Hello my dear sir, I'm here do deliver the design requirement document for our next projects.",
            type: 'text',
            status: 'read',
            timestamp: '2024-08-19T10:25:00.000Z',
            formattedTime: '10:25',
            isOwn: false,
        },
        {
            id: 'msg_002',
            conversationId: 'conv_j_005',
            senderId: 'u_005',
            content: 'Design_project_2025.docx',
            type: 'file',
            status: 'read',
            timestamp: '2024-08-19T10:26:00.000Z',
            formattedTime: '10:26',
            isOwn: false,
            attachment: {
                id: 'att_001',
                name: 'Design_project_2025.docx',
                size: '2.5gb',
                type: 'document',
                url: '#',
                extension: 'docx',
            },
        },
        {
            id: 'msg_003',
            conversationId: 'conv_j_005',
            senderId: 'current_user',
            content:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco labori',
            type: 'text',
            status: 'sent',
            timestamp: '2024-08-19T11:25:00.000Z',
            formattedTime: '11:25',
            isOwn: true,
        },
        {
            id: 'msg_004',
            conversationId: 'conv_j_005',
            senderId: 'current_user',
            content: '',
            type: 'audio',
            status: 'sent',
            timestamp: new Date().toISOString(),
            formattedTime: '01:25',
            isOwn: true,
            audio: {
                duration: '02:12',
                url: '#',
                waveform: generateWaveform(40),
            },
        },
    ],
};

// ─── Service Methods ─────────────────────────────────────────

/**
 * Fetch conversation list for current user.
 * Replace body with:
 *   const res = await fetch(`${API_BASE_URL}/messages/conversations?tab=${params.tab}&search=${params.search}`);
 *   return res.json();
 */
export const fetchConversations = async (
    params: FetchConversationsParams
): Promise<ApiResponse<Conversation[]>> => {
    try {
        await delay(400);
        const { tab, search = '' } = params;
        let data = tab === 'job' ? [...MOCK_CONVERSATIONS_JOB] : [...MOCK_CONVERSATIONS_FREELANCE];
        if (search.trim()) {
            const q = search.toLowerCase();
            data = data.filter(
                (c) =>
                    c.user.name.toLowerCase().includes(q) ||
                    c.lastMessage.toLowerCase().includes(q)
            );
        }
        return { success: true, data, meta: { page: 1, limit: 20, total: data.length, hasMore: false } };
    } catch (err) {
        return { success: false, data: [], error: 'Failed to load conversations.' };
    }
};

/**
 * Fetch messages for a given conversation.
 * Replace body with:
 *   const res = await fetch(`${API_BASE_URL}/messages/${params.conversationId}?page=${params.page}`);
 *   return res.json();
 */
export const fetchMessages = async (
    params: FetchMessagesParams
): Promise<ApiResponse<Message[]>> => {
    try {
        await delay(500);
        const messages = MOCK_MESSAGES[params.conversationId] ?? [];
        return { success: true, data: messages, meta: { page: 1, limit: 50, total: messages.length, hasMore: false } };
    } catch (err) {
        return { success: false, data: [], error: 'Failed to load messages.' };
    }
};

/**
 * Send a message.
 * Replace body with:
 *   const formData = new FormData();
 *   formData.append('content', payload.content);
 *   if (payload.attachment) formData.append('file', payload.attachment);
 *   const res = await fetch(`${API_BASE_URL}/messages/send`, { method: 'POST', body: formData });
 *   return res.json();
 */
export const sendMessage = async (
    payload: SendMessagePayload
): Promise<ApiResponse<Message>> => {
    try {
        await delay(300);
        const newMessage: Message = {
            id: `msg_${Date.now()}`,
            conversationId: payload.conversationId,
            senderId: 'current_user',
            content: payload.content,
            type: payload.type,
            status: 'sent',
            timestamp: new Date().toISOString(),
            formattedTime: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
            isOwn: true,
            ...(payload.attachment && {
                attachment: {
                    id: `att_${Date.now()}`,
                    name: payload.attachment.name,
                    size: `${(payload.attachment.size / (1024 * 1024)).toFixed(1)}mb`,
                    type: payload.attachment.type.startsWith('image/') ? 'image' : 'document',
                    url: URL.createObjectURL(payload.attachment),
                    extension: payload.attachment.name.split('.').pop() ?? 'bin',
                },
            }),
        };
        return { success: true, data: newMessage };
    } catch (err) {
        return { success: false, data: {} as Message, error: 'Failed to send message.' };
    }
};

/**
 * Fetch active conversation user profile.
 * Replace body with:
 *   const res = await fetch(`${API_BASE_URL}/users/${userId}/profile`);
 *   return res.json();
 */
export const fetchConversationUser = async (
    conversationId: string
): Promise<ApiResponse<Conversation | null>> => {
    try {
        await delay(200);
        const allConvs = [...MOCK_CONVERSATIONS_JOB, ...MOCK_CONVERSATIONS_FREELANCE];
        const conv = allConvs.find((c) => c.id === conversationId) ?? null;
        return { success: true, data: conv };
    } catch (err) {
        return { success: false, data: null, error: 'Failed to fetch conversation.' };
    }
};

/**
 * Mark all messages in a conversation as read.
 * Replace body with:
 *   await fetch(`${API_BASE_URL}/messages/${conversationId}/read`, { method: 'PATCH' });
 */
export const markConversationRead = async (conversationId: string): Promise<void> => {
    await delay(100);
    // No-op in mock — backend handles persistence
};
