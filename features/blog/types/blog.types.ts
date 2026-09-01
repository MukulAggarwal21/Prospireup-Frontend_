// ─── Block Types ─────────────────────────────────────────────

export enum BlockType {
    HEADING     = 'HEADING',
    TEXT        = 'TEXT',
    IMAGE       = 'IMAGE',
    VIDEO       = 'VIDEO',
    LIST        = 'LIST',
    BULLETPOINT = 'BULLETPOINT',
    QUOTE       = 'QUOTE',
    EMBED       = 'EMBED',
    DIVIDER     = 'DIVIDER',
    CHECKLIST   = 'CHECKLIST',
}

export interface Block {
    id: string;
    type: BlockType;
    order: number;
    data: Record<string, unknown>;
}

// ─── People ──────────────────────────────────────────────────

/** Denormalised author stored on each post (for list cards) */
export interface AuthorSnapshot {
    adminId: string;
    firstName: string;
    lastName: string;
    avatarUrl: string | null;
}

/** Full author object returned on post detail */
export interface Author {
    id: string;
    firstName: string;
    lastName: string;
    avatarUrl: string | null;
}

// ─── Category & Tag ──────────────────────────────────────────

export interface Category {
    id: string;
    name: string;
    slug: string;
    sortOrder?: number;
    isActive?: boolean;
}

export interface Tag {
    id: string;
    name: string;
    slug: string;
}

// ─── Blog Post (list item) ────────────────────────────────────

/** Shape returned by GET /blog/posts (list) */
export interface BlogPost {
    id: string;
    title: string;
    subtitle: string;
    metaTitle: string | null;
    metaDescription: string | null;
    slug: string;
    coverImageUrl: string | null;
    readTimeMinutes: number;
    viewCount: number;
    isFeatured: boolean;
    authorSnapshot: AuthorSnapshot;
    publishedAt: string;
    category: Category | null;
    tags: Tag[];
}

// ─── Blog Post Detail (single) ────────────────────────────────

/** Shape returned by GET /blog/posts/:slug */
export interface BlogPostDetail {
    id: string;
    title: string;
    subtitle: string;
    slug: string;
    metaTitle: string | null;
    metaDescription: string | null;
    coverImageUrl: string | null;
    blocks: Block[];
    authorSnapshot: AuthorSnapshot;
    author: Author;
    readTimeMinutes: number;
    viewCount: number;
    isFeatured: boolean;
    categoryId: string | null;
    publishedAt: string;
    createdAt: string;
    category: Category | null;
    tags: Tag[];
}

// ─── Pagination ───────────────────────────────────────────────

export interface Pagination {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

/** Shape of GET /blog/posts data field */
export interface PostsResponse {
    posts: BlogPost[];
    pagination: Pagination;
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

// ─── Query Params ────────────────────────────────────────────

export interface BlogListParams {
    page?: number;
    limit?: number;
    categoryId?: string;
    tagId?: string;
    featured?: boolean;
    search?: string;
    sort?: 'latest' | 'views';
}
