'use client';

import React, { memo } from 'react';

const TypingIndicator = memo(function TypingIndicator() {
    return (
        <div
            className="flex justify-start mb-3"
            role="status"
            aria-label="Other user is typing"
        >
            <div className="flex items-center gap-1.5 px-4 py-3 bg-zinc-100 rounded-2xl rounded-bl-sm shadow-sm">
                <span className="sr-only">Typing…</span>
                {[0, 1, 2].map((i) => (
                    <span
                        key={i}
                        className="w-2 h-2 rounded-full bg-zinc-400"
                        style={{
                            animation: 'typing-dot 1.2s ease-in-out infinite',
                            animationDelay: `${i * 0.2}s`,
                            display: 'inline-block',
                        }}
                    />
                ))}
            </div>
        </div>
    );
});

export default TypingIndicator;
