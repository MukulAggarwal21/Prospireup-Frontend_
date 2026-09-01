import React from 'react';
import Image from 'next/image';
import { BlockType } from '@/features/blog/types/blog.types';
import type { Block } from '@/features/blog/types/blog.types';

// ─── Block Data Accessors ──────────────────────────────────────

type BlockData = Record<string, unknown>;
const str = (d: BlockData, k: string): string => (d[k] as string) ?? '';
const num = (d: BlockData, k: string, fb = 2): number => (d[k] as number) ?? fb;
const arr = <T,>(d: BlockData, k: string): T[] => (d[k] as T[]) ?? [];

const getHostname = (url: string): string => {
    try {
        return new URL(url).hostname;
    } catch {
        return url;
    }
};

// ─── YouTube URL → Embed Converter ───────────────────────────

function toYouTubeEmbed(url: string): string {
    const watchId = url.match(/[?&]v=([^&]+)/)?.[1];
    const shortId = url.match(/youtu\.be\/([^?]+)/)?.[1];
    const id = watchId ?? shortId;
    return id ? `https://www.youtube.com/embed/${id}` : url;
}

// ─── Block Components ─────────────────────────────────────────

function HeadingBlock({ data }: { data: BlockData }) {
    const content = str(data, 'content');
    const level = Math.min(Math.max(num(data, 'level', 2), 1), 3) as 1 | 2 | 3;
    const sizeMap: Record<1 | 2 | 3, string> = {
        1: 'text-[34px] md:text-[42px] mb-6 mt-10',
        2: 'text-[26px] md:text-[32px] mb-5 mt-8',
        3: 'text-[20px] md:text-[24px] mb-4 mt-6',
    };
    const Tag = `h${level}` as 'h1' | 'h2' | 'h3';
    return (
        <Tag
            style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
            className={`font-bold text-zinc-900 leading-tight tracking-tight ${sizeMap[level]}`}
        >
            {content}
        </Tag>
    );
}

function TextBlock({ data }: { data: BlockData }) {
    return (
        <div
            style={{ fontFamily: 'var(--font-inter), sans-serif' }}
            className="text-[16px] text-zinc-600 leading-[1.85] mb-5"
            // Content is sanitized on the backend (DOMPurify) — safe to render
            dangerouslySetInnerHTML={{ __html: str(data, 'content') }}
        />
    );
}

function ImageBlock({ data }: { data: BlockData }) {
    const url = str(data, 'url');
    const alt = str(data, 'altText') || str(data, 'caption') || 'Blog image';
    const caption = str(data, 'caption');
    if (!url) return null;
    return (
        <figure className="my-8">
            <div className="relative w-full rounded-2xl overflow-hidden bg-zinc-100" style={{ aspectRatio: '16/9' }}>
                <Image src={url} alt={alt} fill className="object-cover" />
            </div>
            {caption && (
                <figcaption
                    style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                    className="mt-3 text-center text-[13px] text-zinc-400 italic"
                >
                    {caption}
                </figcaption>
            )}
        </figure>
    );
}

function VideoBlock({ data }: { data: BlockData }) {
    const embedUrl = str(data, 'embedUrl');
    const caption = str(data, 'caption');
    if (!embedUrl) return null;
    return (
        <figure className="my-8">
            <div className="relative w-full rounded-2xl overflow-hidden bg-black" style={{ aspectRatio: '16/9' }}>
                <iframe
                    src={toYouTubeEmbed(embedUrl)}
                    title={caption || 'Video'}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full border-0"
                />
            </div>
            {caption && (
                <figcaption
                    style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                    className="mt-3 text-center text-[13px] text-zinc-400 italic"
                >
                    {caption}
                </figcaption>
            )}
        </figure>
    );
}

function ListBlock({ data }: { data: BlockData }) {
    const items = arr<string>(data, 'items');
    const ordered = str(data, 'style') === 'ordered';
    const Tag = ordered ? 'ol' : 'ul';
    return (
        <Tag
            style={{ fontFamily: 'var(--font-inter), sans-serif' }}
            className={`mb-5 pl-6 space-y-2 text-[16px] text-zinc-600 leading-relaxed ${ordered ? 'list-decimal' : 'list-disc'
                }`}
        >
            {items.map((item, i) => <li key={i}>{item}</li>)}
        </Tag>
    );
}

function BulletPointBlock({ data }: { data: BlockData }) {
    const items = arr<string>(data, 'items');
    return (
        <ul
            style={{ fontFamily: 'var(--font-inter), sans-serif' }}
            className="mb-5 pl-6 space-y-2 text-[16px] text-zinc-600 leading-relaxed list-disc"
        >
            {items.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
    );
}

function QuoteBlock({ data }: { data: BlockData }) {
    const content = str(data, 'content');
    const attribution = str(data, 'attribution');
    return (
        <blockquote className="my-8 border-l-4 border-indigo-500 pl-6 py-1">
            <p
                style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
                className="text-[20px] font-semibold text-zinc-800 leading-relaxed italic mb-3"
            >
                &ldquo;{content}&rdquo;
            </p>
            {attribution && (
                <cite
                    style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                    className="text-[14px] font-medium text-indigo-600 not-italic"
                >
                    — {attribution}
                </cite>
            )}
        </blockquote>
    );
}

/**
 * EmbedBlock — renders rich link previews directly from saved block.data.
 *
 * In the ProspireUp architecture:
 *  - When an admin enters a URL, the admin editor calls POST /blog/admin/posts/embed-preview.
 *  - The fetched metadata (oEmbed HTML, OG image, title, description, favicon, siteName)
 *    is saved directly into the post's block.data.
 *  - On public blog pages (GET /blog/posts/:slug), the frontend receives all of this metadata
 *    already populated in block.data — requiring NO admin tokens or extra network calls!
 *
 * Supported rendering modes:
 *  1. oEmbed HTML: interactive embed / iframe (YouTube, Vimeo, etc.)
 *  2. OpenGraph Card: rich card with cover image, site favicon, domain, title, and description.
 *  3. Fallback Card: clean card with domain name, favicon, title, and URL.
 */
function EmbedBlock({ data }: { data: BlockData }) {
    const url = str(data, 'url');
    if (!url) return null;

    const type = str(data, 'type') || 'fallback';
    const html = str(data, 'html');
    const imageUrl = str(data, 'imageUrl') || str(data, 'thumbnailUrl');
    const title = str(data, 'title') || str(data, 'customTitle') || getHostname(url);
    const description = str(data, 'description') || str(data, 'customDescription');
    const hostname = getHostname(url);
    const siteName = str(data, 'siteName') || hostname;

    // ── Mode 1: oEmbed rich content (interactive iframe) ──
    if (type === 'oembed' && html) {
        return (
            <div
                className="my-8 rounded-2xl overflow-hidden [&_iframe]:w-full [&_iframe]:max-w-full [&_iframe]:rounded-2xl"
                dangerouslySetInnerHTML={{ __html: html }}
            />
        );
    }

    // ── Mode 2 & 3: OpenGraph rich card or clean fallback card ──
    return (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="my-8 block rounded-2xl border border-zinc-200 overflow-hidden hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/50 transition-all duration-300 group no-underline"
        >
            {/* OpenGraph Cover Image (if available) */}
            {imageUrl && (
                <div className="relative w-full bg-zinc-100" style={{ aspectRatio: '2/1' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={imageUrl}
                        alt={title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                    />
                </div>
            )}

            {/* Card Body */}
            <div className="p-4 bg-zinc-50 group-hover:bg-indigo-50/30 transition-colors">
                {/* Site Favicon + Name */}
                <div className="flex items-center gap-2 mb-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={`https://www.google.com/s2/favicons?domain=${hostname}&sz=16`}
                        alt=""
                        width={14}
                        height={14}
                        className="rounded-sm opacity-70"
                        loading="lazy"
                    />
                    <span
                        style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                        className="text-[11px] text-zinc-400 font-medium uppercase tracking-wide"
                    >
                        {siteName}
                    </span>
                </div>

                {/* Title */}
                <p
                    style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
                    className="text-[15px] font-bold text-zinc-900 group-hover:text-indigo-600 transition-colors line-clamp-2 mb-1"
                >
                    {title}
                </p>

                {/* Description */}
                {description && (
                    <p
                        style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                        className="text-[13px] text-zinc-500 line-clamp-2 mb-2"
                    >
                        {description}
                    </p>
                )}

                {/* URL */}
                <p
                    style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                    className="text-[11px] text-zinc-400 truncate"
                >
                    {url}
                </p>
            </div>
        </a>
    );
}

function DividerBlock() {
    return <hr className="my-10 border-t border-zinc-100" />;
}

function ChecklistBlock({ data }: { data: BlockData }) {
    const items = arr<{ text: string; checked: boolean }>(data, 'items');
    return (
        <ul style={{ fontFamily: 'var(--font-inter), sans-serif' }} className="mb-5 space-y-2.5">
            {items.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-[16px] text-zinc-600">
                    <span className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center ${item.checked ? 'bg-indigo-600 border-indigo-600' : 'border-zinc-300 bg-white'
                        }`}>
                        {item.checked && (
                            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                        )}
                    </span>
                    <span className={item.checked ? 'line-through text-zinc-400' : ''}>{item.text}</span>
                </li>
            ))}
        </ul>
    );
}

// ─── Main Renderer ────────────────────────────────────────────

interface BlogBlockRendererProps {
    blocks: Block[];
}

export function BlogBlockRenderer({ blocks }: BlogBlockRendererProps) {
    const sorted = [...blocks].sort((a, b) => a.order - b.order);

    return (
        <div>
            {sorted.map((block) => {
                const d = block.data as BlockData;
                switch (block.type) {
                    case BlockType.HEADING: return <HeadingBlock key={block.id} data={d} />;
                    case BlockType.TEXT: return <TextBlock key={block.id} data={d} />;
                    case BlockType.IMAGE: return <ImageBlock key={block.id} data={d} />;
                    case BlockType.VIDEO: return <VideoBlock key={block.id} data={d} />;
                    case BlockType.LIST: return <ListBlock key={block.id} data={d} />;
                    case BlockType.BULLETPOINT: return <BulletPointBlock key={block.id} data={d} />;
                    case BlockType.QUOTE: return <QuoteBlock key={block.id} data={d} />;
                    case BlockType.EMBED: return <EmbedBlock key={block.id} data={d} />;
                    case BlockType.DIVIDER: return <DividerBlock key={block.id} />;
                    case BlockType.CHECKLIST: return <ChecklistBlock key={block.id} data={d} />;
                    default: return null;
                }
            })}
        </div>
    );
}
