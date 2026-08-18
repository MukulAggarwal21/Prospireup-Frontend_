'use client';

/**
 * MessageBubble — Renders a single message bubble.
 * Handles text / file / audio / image with status ticks.
 */

import React, { memo, useState, useCallback } from 'react';
import type { Message } from '@/features/messages/types/messages.types';

interface MessageBubbleProps {
    message: Message;
}

const MessageBubble = memo(function MessageBubble({ message }: MessageBubbleProps) {
    const { isOwn, type } = message;

    return (
        <div
            className={`flex mb-3 ${isOwn ? 'justify-end' : 'justify-start'}`}
            role="article"
            aria-label={isOwn ? 'Sent message' : 'Received message'}
        >
            <div className={`flex flex-col ${isOwn ? 'items-end' : 'items-start'} max-w-[72%] md:max-w-[60%]`}>
                {type === 'text' && <TextBubble message={message} />}
                {type === 'file' && <FileBubble message={message} />}
                {type === 'audio' && <AudioBubble message={message} />}
                {type === 'image' && <ImageBubble message={message} />}
            </div>
        </div>
    );
});

// ─── Text ────────────────────────────────────────────────────

const TextBubble = memo(function TextBubble({ message }: { message: Message }) {
    const { isOwn, content, formattedTime, status } = message;
    return (
        <>
            <div
                style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                className={`px-4 py-3 rounded-2xl text-[13.5px] leading-relaxed break-words font-normal ${isOwn
                    ? 'bg-indigo-600 text-white rounded-br-sm shadow-sm shadow-indigo-200'
                    : 'bg-zinc-100 text-zinc-800 rounded-bl-sm'
                    }`}
            >
                {content}
            </div>
            <MessageMeta time={formattedTime} status={status} isOwn={isOwn} />
        </>
    );
});

// ─── File ────────────────────────────────────────────────────

const FileBubble = memo(function FileBubble({ message }: { message: Message }) {
    const { isOwn, attachment, formattedTime, status } = message;
    if (!attachment) return null;

    const extColor: Record<string, string> = {
        pdf: 'text-red-500 bg-red-50 border-red-100',
        doc: 'text-blue-500 bg-blue-50 border-blue-100',
        docx: 'text-blue-500 bg-blue-50 border-blue-100',
        xls: 'text-emerald-500 bg-emerald-50 border-emerald-100',
        xlsx: 'text-emerald-500 bg-emerald-50 border-emerald-100',
        ppt: 'text-orange-500 bg-orange-50 border-orange-100',
        pptx: 'text-orange-500 bg-orange-50 border-orange-100',
    };
    const colorClass = extColor[attachment.extension] ?? 'text-indigo-500 bg-indigo-50 border-indigo-100';

    return (
        <>
            <a
                href={attachment.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open file ${attachment.name}`}
                className="flex items-center gap-3 px-4 py-3.5 bg-white border border-zinc-200 rounded-2xl hover:border-zinc-300 hover:shadow-md transition-all cursor-pointer max-w-[280px] group"
            >
                {/* Icon */}
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${colorClass}`}>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                </div>
                <div className="min-w-0 flex-1">
                    <p
                        style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
                        className="text-[13.5px] font-semibold text-zinc-800 truncate group-hover:text-zinc-900 leading-snug"
                    >
                        {attachment.name}
                    </p>
                    <p
                        style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                        className="text-[11.5px] text-zinc-400 mt-0.5 font-medium uppercase tracking-wide"
                    >
                        {attachment.extension} · {attachment.size}
                    </p>
                </div>
                {/* Download arrow */}
                <svg className="w-4 h-4 text-zinc-300 group-hover:text-zinc-500 shrink-0 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
            </a>
            <MessageMeta time={formattedTime} status={status} isOwn={isOwn} />
        </>
    );
});

// ─── Audio ───────────────────────────────────────────────────

const AudioBubble = memo(function AudioBubble({ message }: { message: Message }) {
    const { isOwn, audio, formattedTime, status } = message;
    const [isPlaying, setIsPlaying] = useState(false);
    if (!audio) return null;

    const handlePlay = useCallback(() => setIsPlaying((p) => !p), []);

    return (
        <>
            <div
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl ${isOwn
                    ? 'bg-indigo-600 rounded-br-sm shadow-sm shadow-indigo-200'
                    : 'bg-zinc-100 rounded-bl-sm'
                    }`}
                style={{ minWidth: '220px', maxWidth: '280px' }}
            >
                {/* Play / Pause */}
                <button
                    onClick={handlePlay}
                    aria-label={isPlaying ? 'Pause' : 'Play voice message'}
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all active:scale-90 ${isOwn
                        ? 'bg-white/20 hover:bg-white/30 text-white'
                        : 'bg-white shadow-md hover:shadow-lg text-indigo-600'
                        }`}
                >
                    {isPlaying ? (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                        </svg>
                    ) : (
                        <svg className="w-4 h-4 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                        </svg>
                    )}
                </button>

                {/* Waveform */}
                <div className="flex items-center gap-[2px] flex-1" aria-label="Waveform" role="img">
                    {audio.waveform.map((amp, i) => (
                        <div
                            key={i}
                            className={`rounded-full transition-all ${isOwn ? 'bg-white/60' : 'bg-indigo-400'
                                } ${isPlaying && i % 3 === 0 ? 'opacity-100' : 'opacity-70'}`}
                            style={{ width: '2.5px', height: `${Math.max(4, amp * 30)}px` }}
                        />
                    ))}
                </div>

                {/* Duration */}
                <span
                    style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                    className={`text-[11px] font-semibold tabular-nums shrink-0 ${isOwn ? 'text-white/80' : 'text-zinc-500'
                        }`}
                >
                    {audio.duration}
                </span>
            </div>
            <MessageMeta time={formattedTime} status={status} isOwn={isOwn} />
        </>
    );
});

// ─── Image ───────────────────────────────────────────────────

const ImageBubble = memo(function ImageBubble({ message }: { message: Message }) {
    const { attachment, formattedTime, status, isOwn } = message;
    if (!attachment) return null;

    return (
        <>
            <div className="rounded-2xl overflow-hidden border border-zinc-200 shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={attachment.url}
                    alt={attachment.name}
                    className="max-w-[240px] max-h-[200px] object-cover"
                />
            </div>
            <MessageMeta time={formattedTime} status={status} isOwn={isOwn} />
        </>
    );
});

// ─── Meta ────────────────────────────────────────────────────

const MessageMeta = memo(function MessageMeta({
    time, status, isOwn,
}: { time: string; status: Message['status']; isOwn: boolean }) {
    return (
        <div className={`flex items-center gap-1.5 mt-1.5 ${isOwn ? 'flex-row-reverse' : 'flex-row'}`}>
            <span
                style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                className="text-[11px] text-zinc-400 font-medium tabular-nums"
            >
                {time}
            </span>
            {isOwn && <StatusTick status={status} />}
        </div>
    );
});

const StatusTick = memo(function StatusTick({ status }: { status: Message['status'] }) {
    if (status === 'sending') return (
        <svg className="w-3.5 h-3.5 text-zinc-300 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
    );
    if (status === 'sent') return (
        <svg className="w-3.5 h-3.5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
    );
    if (status === 'read') return (
        <div className="flex -space-x-1.5">
            {[0, 1].map((i) => (
                <svg key={i} className="w-3.5 h-3.5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
            ))}
        </div>
    );
    if (status === 'failed') return (
        <svg className="w-3.5 h-3.5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
        </svg>
    );
    return null;
});

export default MessageBubble;
