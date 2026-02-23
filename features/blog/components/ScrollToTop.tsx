'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/**
 * ScrollToTop — floating button that appears after scrolling down.
 * Client component (needs window/scroll access).
 */
export function ScrollToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const target = document.getElementById('blog-detail-scroll');
        if (!target) return;
        const handler = () => setVisible(target.scrollTop > 300);
        target.addEventListener('scroll', handler, { passive: true });
        return () => target.removeEventListener('scroll', handler);
    }, []);

    if (!visible) return null;

    return (
        <button
            onClick={() =>
                document.getElementById('blog-detail-scroll')?.scrollTo({ top: 0, behavior: 'smooth' })
            }
            aria-label="Scroll to top"
            className="fixed bottom-8 right-8 z-50 w-11 h-11 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-lg hover:bg-indigo-700 active:scale-95 transition-all"
        >
            <ArrowUp size={18} />
        </button>
    );
}
