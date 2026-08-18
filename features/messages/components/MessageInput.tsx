'use client';

import React, {
    memo, useState, useCallback, useRef, useEffect, KeyboardEvent,
} from 'react';
import type { MessageType } from '@/features/messages/types/messages.types';

interface MessageInputProps {
    isSending: boolean;
    disabled: boolean;
    onSend: (payload: { content: string; type: MessageType; attachment?: File }) => Promise<void>;
}

const ACCEPTED_FILE_TYPES = '.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.jpg,.jpeg,.png,.gif,.webp';

const MessageInput = memo(function MessageInput({ isSending, disabled, onSend }: MessageInputProps) {
    const [inputText, setInputText] = useState('');
    const [isRecording, setIsRecording] = useState(false);
    const [attachedFile, setAttachedFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const isDisabled = disabled || isSending;
    const canSend = (inputText.trim().length > 0 || !!attachedFile) && !isDisabled;

    // Auto-resize textarea height
    useEffect(() => {
        const ta = textareaRef.current;
        if (!ta) return;
        ta.style.height = 'auto';
        ta.style.height = `${Math.min(ta.scrollHeight, 120)}px`;
    }, [inputText]);

    // Cleanup timer
    useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

    const handleSend = useCallback(async () => {
        if (!canSend) return;
        const content = inputText.trim();
        const type: MessageType = attachedFile
            ? attachedFile.type.startsWith('image/') ? 'image' : 'file'
            : 'text';
        setInputText('');
        setAttachedFile(null);
        if (textareaRef.current) textareaRef.current.style.height = 'auto';
        await onSend({ content, type, attachment: attachedFile ?? undefined });
    }, [canSend, inputText, attachedFile, onSend]);

    const handleKeyDown = useCallback(
        (e: KeyboardEvent<HTMLTextAreaElement>) => {
            if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
        },
        [handleSend]
    );

    const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) setAttachedFile(file);
        e.target.value = '';
    }, []);

    const handleVoiceRecord = useCallback(() => {
        if (isRecording) {
            setIsRecording(false);
            if (timerRef.current) clearTimeout(timerRef.current);
            onSend({ content: '', type: 'audio' });
        } else {
            setIsRecording(true);
            timerRef.current = setTimeout(() => {
                setIsRecording(false);
                onSend({ content: '', type: 'audio' });
            }, 60_000);
        }
    }, [isRecording, onSend]);

    return (
        <div className="px-4 md:px-5 py-3.5">
            {/* Attached file pill */}
            {attachedFile && (
                <div className="flex items-center gap-2 mb-2.5 px-3 py-2 bg-indigo-50 border border-indigo-100 rounded-xl">
                    <svg className="w-3.5 h-3.5 text-indigo-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                    </svg>
                    <span
                        style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                        className="text-[12px] text-indigo-700 font-semibold truncate flex-1"
                    >
                        {attachedFile.name}
                    </span>
                    <button
                        onClick={() => setAttachedFile(null)}
                        aria-label="Remove file"
                        className="text-indigo-400 hover:text-indigo-600 transition-colors shrink-0"
                    >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            )}

            {/* Main bar */}
            <div
                className={`flex items-end gap-2 px-3.5 py-2.5 bg-zinc-50 border rounded-2xl transition-all duration-200 ${isDisabled
                        ? 'border-zinc-200 opacity-60'
                        : 'border-zinc-200 focus-within:bg-white focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-100'
                    }`}
            >
                {/* Attach */}
                <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isDisabled}
                    aria-label="Attach file"
                    title="Attach file"
                    className="shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-zinc-400 hover:text-indigo-500 hover:bg-indigo-50 transition-all active:scale-90 disabled:pointer-events-none mb-0.5"
                >
                    <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                    </svg>
                </button>
                <input ref={fileInputRef} type="file" accept={ACCEPTED_FILE_TYPES} className="hidden" onChange={handleFileChange} aria-hidden />

                {/* Textarea */}
                <textarea
                    ref={textareaRef}
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={isDisabled}
                    placeholder={isRecording ? '🔴 Recording…' : 'Type a message…'}
                    aria-label="Type a message"
                    rows={1}
                    style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                    className="flex-1 resize-none bg-transparent text-[13.5px] font-normal text-zinc-800 placeholder-zinc-400 outline-none leading-relaxed py-0.5 max-h-[120px] overflow-y-auto no-scrollbar disabled:placeholder-zinc-300"
                />

                {/* Right actions */}
                <div className="flex items-center gap-0.5 shrink-0 mb-0.5">
                    {/* Emoji */}
                    <button
                        aria-label="Add emoji"
                        disabled={isDisabled}
                        className="w-8 h-8 flex items-center justify-center rounded-lg text-zinc-400 hover:text-amber-500 hover:bg-amber-50 transition-all active:scale-90 disabled:pointer-events-none"
                    >
                        <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </button>

                    {/* Voice */}
                    <button
                        onClick={handleVoiceRecord}
                        aria-label={isRecording ? 'Stop recording' : 'Record voice message'}
                        aria-pressed={isRecording}
                        disabled={isSending || disabled}
                        className={`w-8 h-8 flex items-center justify-center rounded-lg transition-all active:scale-90 disabled:pointer-events-none ${isRecording
                                ? 'text-red-500 bg-red-50 animate-pulse'
                                : 'text-zinc-400 hover:text-indigo-500 hover:bg-indigo-50'
                            }`}
                    >
                        <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 016 0v6a3 3 0 01-3 3z" />
                        </svg>
                    </button>

                    {/* Send */}
                    <button
                        onClick={handleSend}
                        disabled={!canSend}
                        aria-label="Send message"
                        className={`flex items-center gap-1.5 px-4 h-8 rounded-xl text-[12.5px] font-semibold transition-all active:scale-95 ml-1 ${canSend
                                ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shadow-indigo-200'
                                : 'bg-zinc-100 text-zinc-400 cursor-not-allowed'
                            }`}
                        style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
                    >
                        {isSending ? (
                            <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                        ) : (
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                            </svg>
                        )}
                        <span className="hidden sm:inline">Send</span>
                    </button>
                </div>
            </div>
        </div>
    );
});

export default MessageInput;
