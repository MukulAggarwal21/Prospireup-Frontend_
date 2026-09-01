'use client';

import { useEffect, useRef } from 'react';
import { recordBlogView } from '@/features/blog/api/blog.api';

interface BlogViewTrackerProps {
    slug: string;
}

// Guard to prevent duplicate calls across React StrictMode dev mounts
const recordedSlugs = new Set<string>();

/**
 * BlogViewTracker
 *
 * Client-side component that records a blog view via POST /blog/posts/:slug/view.
 * Calling from the browser ensures the user's real IP is transmitted, allowing
 * backend Redis 24h deduplication to work properly.
 *
 * Includes guard to prevent duplicate executions caused by React StrictMode double mounting.
 */
export function BlogViewTracker({ slug }: BlogViewTrackerProps) {
    const hasFired = useRef(false);

    useEffect(() => {
        if (!slug || hasFired.current || recordedSlugs.has(slug)) return;

        hasFired.current = true;
        recordedSlugs.add(slug);

        recordBlogView(slug);
    }, [slug]);

    return null;
}
