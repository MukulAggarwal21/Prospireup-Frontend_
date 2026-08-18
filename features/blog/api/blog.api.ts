/**
 * blog.service.ts
 *
 * Reusable service layer for all blog API calls.
 * Currently backed by mock data — swap `MOCK = false` and wire real endpoints.
 *
 * All functions are async and return a typed ApiResponse<T> so callers
 * never have to handle fetch internals. The service can be used from
 * Server Components directly (no useEffect needed).
 */

import type {
    Blog,
    BlogCategory,
    BlogListParams,
    ApiResponse,
} from '@/features/blog/types/blog.types';

// ─── Config ──────────────────────────────────────────────────

const USE_MOCK = true; // Set false when real backend is ready
const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? '';
const SIMULATED_DELAY_MS = 600;

// ─── Mock Data ───────────────────────────────────────────────

const img = (id: number) =>
    `https://picsum.photos/seed/blog${id}/800/480`;

const MOCK_BLOGS: Blog[] = [
    {
        id: '1',
        slug: 'global-markets-surge-amid-tech-optimism',
        title: 'Global Markets Surge Amid Tech Optimism',
        excerpt:
            'Progressively incentivize cooperative systems through technically sound functionalities.',
        content: `
      <h2>Section 1.10.32 of "de Finibus Bonorum et Malorum", written by Cicero in 45 BC</h2>
      <p>"Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt."</p>
      <h3>1914 translation by H. Rackham</h3>
      <p>"But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness."</p>
      <h3>Section 1.10.33 of "de Finibus Bonorum et Malorum"</h3>
      <p>"At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi."</p>
    `,
        featuredImage: img(1),
        category: 'equities',
        author: { name: 'ProspireUp Team' },
        publishedAt: '2025-02-22T08:00:00Z',
        timeAgo: '2 Hours Ago',
        readingTime: 4,
        tags: ['markets', 'tech', 'equities'],
    },
    {
        id: '2',
        slug: 'oil-prices-rise-on-supply-concerns',
        title: 'Oil Prices Rise on Supply Concerns',
        excerpt:
            'Progressively incentivize cooperative systems through technically sound functionalities.',
        content: `<p><strong>Global oil markets have entered a renewed phase of volatility</strong> as tightening supply conditions continue to shape the broader energy sector outlook. Over the past several weeks, traders and institutional investors have responded to increasingly constrained output levels, pushing benchmark prices significantly higher. What initially appeared to be a temporary tightening cycle has now evolved into a more sustained supply-driven rally.</p>

<p>A central force behind this upward momentum has been the latest policy direction from <strong>:contentReference[oaicite:0]{index=0}</strong>, the coalition of major oil-producing nations that includes members of the Organization of the Petroleum Exporting Countries and key non-OPEC allies. The group’s recent production cuts have been <em>more aggressive than market participants had anticipated</em>, removing additional barrels from global supply at a time when inventories were already trending lower.</p>

<p>As a result of these coordinated cuts, <strong>:contentReference[oaicite:1]{index=1}</strong> has surged above several critical technical resistance levels, triggering further buying activity from algorithmic and momentum-driven traders. Breaking through these thresholds has reinforced bullish sentiment, with many analysts now revising short-term price forecasts upward.</p>

<p>The tightening supply backdrop comes amid steady global demand, particularly from emerging Asian economies where industrial activity and transportation consumption remain resilient. Seasonal demand patterns, coupled with strategic stockpile management in key consuming nations, have amplified the impact of OPEC+ supply discipline on pricing dynamics.</p>

<p>Energy market strategists note that compliance among member countries has been unusually strong this cycle. Historically, production agreements have occasionally faced challenges due to quota overruns. However, recent data suggests a higher degree of adherence, strengthening the credibility of the group’s supply management strategy and reinforcing investor confidence in sustained output restraint.</p>

<p>Geopolitical uncertainties have also contributed to the upward pressure. Ongoing regional tensions, sanctions on certain producers, and infrastructure vulnerabilities have heightened concerns about potential disruptions. Even the perception of risk can influence futures markets, adding a geopolitical premium to crude benchmarks.</p>

<p>Financial markets have reacted swiftly. Energy equities have outperformed broader indices in recent sessions, while options markets show increased hedging activity against further price spikes. Refiners and airlines, both highly sensitive to crude price fluctuations, are closely monitoring developments as input cost pressures begin to build.</p>

<p>Meanwhile, central banks and policymakers are paying close attention to energy-driven inflation risks. Higher crude prices can ripple through transportation, manufacturing, and consumer goods sectors, potentially complicating monetary policy decisions in major economies.</p>

<p>Looking ahead, the sustainability of this rally will depend on several interrelated factors: continued discipline from OPEC+, the pace of global economic growth, inventory trends in major consuming nations, and the response of U.S. shale producers. Should supply remain constrained while demand holds steady, upward momentum could persist in the near term.</p>

<p>In summary, global oil markets are currently being defined by deliberate supply management and resilient demand conditions. With OPEC+ maintaining an assertive production stance and Brent crude breaking through important resistance levels, the energy sector narrative remains firmly tilted toward tighter balances and elevated price volatility in the weeks ahead.</p>
 `,
        featuredImage: img(2),
        category: 'raw-materials',
        author: { name: 'ProspireUp Team' },
        publishedAt: '2025-02-22T06:00:00Z',
        timeAgo: '4 Hours Ago',
        readingTime: 3,
        tags: ['oil', 'commodities', 'energy'],
    },
    {
        id: '3',
        slug: 'goldman-sachs-sees-growth-slowdown',
        title: 'Goldman Sachs Sees Growth Slowdown',
        excerpt:
            'Progressively incentivize cooperative systems through technically sound functionalities.',
        content: `<p>Goldman Sachs revised its global GDP forecast downward citing tighter monetary conditions and slowing consumer spending in key economies.</p>`,
        featuredImage: img(3),
        category: 'economy',
        author: { name: 'ProspireUp Team' },
        publishedAt: '2025-02-22T04:00:00Z',
        timeAgo: '6 Hours Ago',
        readingTime: 5,
        tags: ['Goldman Sachs', 'GDP', 'economy'],
    },
    {
        id: '4',
        slug: 'bond-yields-fall-amid-economic-uncertainty',
        title: 'Bond Yields Fall Amid Economic Uncertainty',
        excerpt:
            'Progressively incentivize cooperative systems through technically sound functionalities.',
        content: `<p>Treasury yields retreated as investors flocked to safe-haven assets amid growing uncertainty about the pace of Federal Reserve rate cuts in 2025.</p>`,
        featuredImage: img(4),
        category: 'fixed-income',
        author: { name: 'ProspireUp Team' },
        publishedAt: '2025-02-22T02:00:00Z',
        timeAgo: '8 Hours Ago',
        readingTime: 3,
        tags: ['bonds', 'treasury', 'fixed income'],
    },
    {
        id: '5',
        slug: 'inflation-rate-steady-experts-weigh-in',
        title: 'Inflation Rate Steady, Experts Weigh In',
        excerpt:
            'Progressively incentivize cooperative systems through technically sound functionalities.',
        content: `<p>CPI data released this week showed inflation holding steady at 3.1%, defying expectations of a more pronounced decline. Economists debate whether this represents a new floor or a temporary plateau.</p>`,
        featuredImage: img(5),
        category: 'economy',
        author: { name: 'ProspireUp Team' },
        publishedAt: '2025-02-22T07:00:00Z',
        timeAgo: '3 Hours Ago',
        readingTime: 4,
        tags: ['inflation', 'CPI', 'economy'],
    },
    {
        id: '6',
        slug: 'fed-meeting-minutes-reveal-policy-debate',
        title: 'Fed Meeting Minutes Reveal Policy Debate',
        excerpt:
            'Progressively incentivize cooperative systems through technically sound functionalities.',
        content: `<p>Federal Reserve meeting minutes showed significant disagreement among policymakers regarding the timing and magnitude of potential rate cuts. Hawkish voices dominated the discussion.</p>`,
        featuredImage: img(6),
        category: 'economy',
        author: { name: 'ProspireUp Team' },
        publishedAt: '2025-02-22T05:00:00Z',
        timeAgo: '5 Hours Ago',
        readingTime: 6,
        tags: ['Fed', 'monetary policy', 'rates'],
    },
    {
        id: '7',
        slug: 'tech-stocks-lead-market-rally',
        title: 'Tech Stocks Lead Market Rally',
        excerpt:
            'Progressively incentivize cooperative systems through technically sound functionalities.',
        content: `<p>Technology shares surged on the back of better-than-expected earnings from mega-cap companies, dragging broader indices higher despite macro headwinds.</p>`,
        featuredImage: img(7),
        category: 'equities',
        author: { name: 'ProspireUp Team' },
        publishedAt: '2025-02-22T03:00:00Z',
        timeAgo: '7 Hours Ago',
        readingTime: 3,
        tags: ['tech', 'equities', 'earnings'],
    },
    {
        id: '8',
        slug: 'central-banks-hold-rates-steady',
        title: 'Central Banks Hold Rates Steady',
        excerpt:
            'Progressively incentivize cooperative systems through technically sound functionalities.',
        content: `<p>In a synchronized move, central banks across Europe and Asia held benchmark rates unchanged, signalling a cautious wait-and-see approach ahead of key data releases.</p>`,
        featuredImage: img(8),
        category: 'economy',
        author: { name: 'ProspireUp Team' },
        publishedAt: '2025-02-22T01:00:00Z',
        timeAgo: '9 Hours Ago',
        readingTime: 4,
        tags: ['central bank', 'rates', 'economy'],
    },
    {
        id: '9',
        slug: 'bitcoin-crosses-70k-mark',
        title: 'Bitcoin Crosses $70K Mark Again',
        excerpt:
            'Progressively incentivize cooperative systems through technically sound functionalities.',
        content: `<p>Bitcoin surged past the $70,000 mark for the second time this year, driven by institutional demand and growing ETF inflows from US-based products.</p>`,
        featuredImage: img(9),
        category: 'digital-assets',
        author: { name: 'ProspireUp Team' },
        publishedAt: '2025-02-22T09:00:00Z',
        timeAgo: '1 Hour Ago',
        readingTime: 3,
        tags: ['bitcoin', 'crypto', 'digital assets'],
    },
    {
        id: '10',
        slug: 'real-estate-recovery-gains-momentum',
        title: 'Real Estate Recovery Gains Momentum',
        excerpt:
            'Progressively incentivize cooperative systems through technically sound functionalities.',
        content: `<p>Property markets across major cities are showing signs of recovery, with transaction volumes rising and price declines moderating after 18 months of correction.</p>`,
        featuredImage: img(10),
        category: 'property',
        author: { name: 'ProspireUp Team' },
        publishedAt: '2025-02-21T10:00:00Z',
        timeAgo: '14 Hours Ago',
        readingTime: 5,
        tags: ['real estate', 'property', 'housing'],
    },
    {
        id: '11',
        slug: 'dollar-weakens-against-major-currencies',
        title: 'Dollar Weakens Against Major Currencies',
        excerpt:
            'Progressively incentivize cooperative systems through technically sound functionalities.',
        content: `<p>The US dollar index (DXY) declined for the third consecutive week amid expectations of Fed easing, boosting emerging market currencies and commodities denominated in dollars.</p>`,
        featuredImage: img(11),
        category: 'fx',
        author: { name: 'ProspireUp Team' },
        publishedAt: '2025-02-21T08:00:00Z',
        timeAgo: '16 Hours Ago',
        readingTime: 3,
        tags: ['dollar', 'forex', 'DXY'],
    },
    {
        id: '12',
        slug: 'gold-hits-all-time-high',
        title: 'Gold Hits All-Time High on Safe Haven Demand',
        excerpt:
            'Progressively incentivize cooperative systems through technically sound functionalities.',
        content: `<p>Gold prices surged to an all-time high as geopolitical uncertainty and expectations of lower real yields made the precious metal increasingly attractive to investors globally.</p>`,
        featuredImage: img(12),
        category: 'raw-materials',
        author: { name: 'ProspireUp Team' },
        publishedAt: '2025-02-21T06:00:00Z',
        timeAgo: '18 Hours Ago',
        readingTime: 4,
        tags: ['gold', 'commodities', 'safe-haven'],
    },
];

// ─── Helpers ─────────────────────────────────────────────────

function delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function filterBlogs(blogs: Blog[], params: BlogListParams): Blog[] {
    let result = [...blogs];

    if (params.category && params.category !== 'all') {
        result = result.filter((b) => b.category === params.category);
    }

    if (params.search?.trim()) {
        const q = params.search.toLowerCase();
        result = result.filter(
            (b) =>
                b.title.toLowerCase().includes(q) ||
                b.excerpt.toLowerCase().includes(q) ||
                b.tags.some((t) => t.toLowerCase().includes(q))
        );
    }

    return result;
}

// ─── Real API Fetcher ────────────────────────────────────────

async function apiFetch<T>(
    endpoint: string,
    options?: RequestInit
): Promise<ApiResponse<T>> {
    try {
        const res = await fetch(`${API_BASE}${endpoint}`, {
            ...options,
            next: { revalidate: 3600 }, // ISR: revalidate every hour
            headers: {
                'Content-Type': 'application/json',
                ...(options?.headers ?? {}),
            },
        });

        if (!res.ok) {
            return { success: false, error: `HTTP ${res.status}: ${res.statusText}` };
        }

        const data: T = await res.json();
        return { success: true, data };
    } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown network error';
        return { success: false, error: message };
    }
}

// ─── Public API ──────────────────────────────────────────────

/**
 * Fetch paginated blog list. Filtered by category + search.
 * Server Components can call this directly (no useEffect).
 */
export async function fetchBlogs(
    params: BlogListParams = {}
): Promise<ApiResponse<Blog[]>> {
    if (USE_MOCK) {
        await delay(SIMULATED_DELAY_MS);
        const filtered = filterBlogs(MOCK_BLOGS, params);
        return { success: true, data: filtered };
    }

    const qs = new URLSearchParams();
    if (params.category && params.category !== 'all')
        qs.set('category', params.category);
    if (params.search) qs.set('search', params.search);
    if (params.page) qs.set('page', String(params.page));
    if (params.limit) qs.set('limit', String(params.limit));

    return apiFetch<Blog[]>(`/api/blogs?${qs.toString()}`);
}

/**
 * Fetch a single blog post by its slug.
 */
export async function fetchBlogBySlug(
    slug: string
): Promise<ApiResponse<Blog>> {
    if (USE_MOCK) {
        await delay(SIMULATED_DELAY_MS);
        const blog = MOCK_BLOGS.find((b) => b.slug === slug);
        if (!blog) return { success: false, error: 'Blog not found' };
        return { success: true, data: blog };
    }

    return apiFetch<Blog>(`/api/blogs/${slug}`);
}

/**
 * Fetch related blogs (same category, excluding current slug).
 */
export async function fetchRelatedBlogs(
    slug: string,
    category: BlogCategory,
    limit = 3
): Promise<ApiResponse<Blog[]>> {
    if (USE_MOCK) {
        await delay(300);
        const related = MOCK_BLOGS.filter(
            (b) => b.slug !== slug && (b.category === category || category === 'all')
        ).slice(0, limit);
        return { success: true, data: related };
    }

    return apiFetch<Blog[]>(
        `/api/blogs/related?slug=${slug}&category=${category}&limit=${limit}`
    );
}

/**
 * Returns all slugs — used by generateStaticParams for SSG.
 */
export async function fetchAllSlugs(): Promise<string[]> {
    if (USE_MOCK) {
        return MOCK_BLOGS.map((b) => b.slug);
    }

    const res = await apiFetch<{ slug: string }[]>('/api/blogs/slugs');
    if (!res.success) return [];
    return res.data.map((b) => b.slug);
}
