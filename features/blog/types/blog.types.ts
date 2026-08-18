// ─── Blog Types ───────────────────────────────────────────────

export type BlogCategory =
    | 'all'
    | 'economy'
    | 'equities'
    | 'digital-assets'
    | 'property'
    | 'raw-materials'
    | 'fixed-income'
    | 'fx';

export interface BlogAuthor {
    name: string;
    avatarUrl?: string;
}

export interface Blog {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    content: string;           // HTML or markdown string
    featuredImage: string;
    category: BlogCategory;
    author: BlogAuthor;
    publishedAt: string;       // ISO date string
    timeAgo: string;           // e.g. "2 Hours Ago"
    readingTime: number;       // minutes
    tags: string[];
}

// ─── API Response Wrappers ───────────────────────────────────

export interface ApiSuccess<T> {
    success: true;
    data: T;
}

export interface ApiError {
    success: false;
    error: string;
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

export interface BlogListParams {
    category?: BlogCategory;
    search?: string;
    page?: number;
    limit?: number;
}
