/**
 * blog.api.ts
 *
 * All blog data fetching. Zero mock data.
 * ─────────────────────────────────────────────────────────────
 * To switch backends: update NEXT_PUBLIC_API_BASE_URL in .env
 * Everything else stays the same.
 */

import type {
    BlogPost,
    BlogPostDetail,
    Category,
    PostsResponse,
    BlogListParams,
    ApiResponse,
} from '@/features/blog/types/blog.types';

// ─── Config ──────────────────────────────────────────────────

const API_BASE = `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1`;

// ─── Core Fetcher ─────────────────────────────────────────────

/**
 * Generic ISR-aware fetch wrapper.
 * Unwraps the backend envelope { success, data, message }.
 * Returns a typed ApiResponse<T> — callers never touch fetch internals.
 */
async function apiFetch<T>(
    endpoint: string,
    options?: RequestInit
): Promise<ApiResponse<T>> {
    try {
        const res = await fetch(`${API_BASE}${endpoint}`, {
            ...options,
            next: { revalidate: 3600 }, // ISR — 1 hour
            headers: {
                'Content-Type': 'application/json',
                ...(options?.headers ?? {}),
            },
        });

        if (!res.ok) {
            return { success: false, error: `HTTP ${res.status}: ${res.statusText}` };
        }

        const json = await res.json();
        return { success: true, data: json.data as T };
    } catch (err) {
        return {
            success: false,
            error: err instanceof Error ? err.message : 'Network error',
        };
    }
}

// ─── Public Functions ─────────────────────────────────────────

/**
 * GET /blog/posts
 * Paginated list with optional filters: category, search, sort, featured.
 */
export async function fetchPosts(
    params: BlogListParams = {}
): Promise<ApiResponse<PostsResponse>> {
    const qs = new URLSearchParams();
    if (params.page)               qs.set('page',       String(params.page));
    if (params.limit)              qs.set('limit',      String(params.limit));
    if (params.categoryId)         qs.set('categoryId', params.categoryId);
    if (params.tagId)              qs.set('tagId',      params.tagId);
    if (params.featured != null)   qs.set('featured',   String(params.featured));
    if (params.search)             qs.set('search',     params.search);
    if (params.sort)               qs.set('sort',       params.sort);

    return apiFetch<PostsResponse>(`/blog/posts?${qs.toString()}`);
}

/**
 * GET /blog/posts/:slug
 * Full post detail including ordered blocks.
 */
export async function fetchPostBySlug(
    slug: string
): Promise<ApiResponse<BlogPostDetail>> {
    return apiFetch<BlogPostDetail>(`/blog/posts/${slug}`);
}

/**
 * Related posts — same category, excluding the current post.
 * Reuses GET /blog/posts with categoryId filter.
 */
export async function fetchRelatedPosts(
    categoryId: string | null,
    excludeSlug: string,
    limit = 3
): Promise<ApiResponse<BlogPost[]>> {
    const qs = new URLSearchParams({ limit: String(limit + 1), sort: 'latest' });
    if (categoryId) qs.set('categoryId', categoryId);

    const res = await apiFetch<PostsResponse>(`/blog/posts?${qs.toString()}`);
    if (!res.success) return res;

    const filtered = res.data.posts
        .filter((p) => p.slug !== excludeSlug)
        .slice(0, limit);

    return { success: true, data: filtered };
}

/**
 * GET /blog/categories
 * All active categories for filter tabs.
 */
export async function fetchCategories(): Promise<ApiResponse<Category[]>> {
    return apiFetch<Category[]>('/blog/categories');
}

/**
 * Slugs for generateStaticParams (SSG at build time).
 * Fetches the first page of posts to collect slugs.
 */
export async function fetchAllSlugs(): Promise<string[]> {
    const res = await apiFetch<PostsResponse>('/blog/posts?limit=50');
    if (!res.success) return [];
    return res.data.posts.map((p) => p.slug);
}

/**
 * POST /blog/posts/:slug/view
 * Increments view count with IP-based 24h deduplication.
 * Designed to be called fire-and-forget from the client browser.
 */
export async function recordBlogView(slug: string): Promise<void> {
    try {
        await fetch(`${API_BASE}/blog/posts/${encodeURIComponent(slug)}/view`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
        });
    } catch {
        // Fire-and-forget: ignore errors silently
    }
}
