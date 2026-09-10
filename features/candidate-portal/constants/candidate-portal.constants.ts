/**
 * @file candidate-portal.constants.ts
 * @description Constants for Candidate Portal navigation tabs,
 * default carousel banners, and search category options.
 */

import type {
  CandidateNavTabItem,
  CarouselBannerItem,
  CandidateUserProfile,
} from '../types/candidate-portal.types';

/**
 * Main sub-navigation tabs for Candidate Portal (website-style nav line).
 */
export const CANDIDATE_NAV_TABS: CandidateNavTabItem[] = [
  { id: 'courses', label: 'All Courses' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'interviews', label: 'Interviews' },
  { id: 'jobs', label: 'Apply For Job' },
  { id: 'freelance', label: 'Freelance Work' },
  { id: 'blogs', label: 'Blogs' },
  { id: 'tools', label: 'Tools' },
];

/**
 * Category dropdown options for Hero Search Bar.
 */
export const HERO_SEARCH_CATEGORIES = [
  { value: '', label: 'Category' },
  { value: 'all', label: 'All Categories' },
  { value: 'ca-final', label: 'CA Final' },
  { value: 'ca-inter', label: 'CA Intermediate' },
  { value: 'direct-tax', label: 'Direct & Indirect Tax' },
  { value: 'audit', label: 'Statutory & Internal Audit' },
  { value: 'financial-management', label: 'Financial Management (AFM)' },
  { value: 'financial-reporting', label: 'Financial Reporting (FR)' },
  { value: 'articleship', label: 'Articleship & Training' },
  { value: 'freelance', label: 'Freelance Advisory' },
];

/**
 * Compact-height SVG banners (1200x200) with generous top/bottom/side padding
 * and proportional typography perfectly tailored for half-height hero banners.
 */
const BANNER_1_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 200" width="1200" height="200">
  <defs>
    <linearGradient id="bg1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#091124"/>
      <stop offset="50%" stop-color="#14213d"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>

    <linearGradient id="glow1" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#3b82f6"/>
      <stop offset="100%" stop-color="#60a5fa"/>
    </linearGradient>

    <pattern id="pat1" width="30" height="30" patternUnits="userSpaceOnUse">
      <path
        d="M 30 0 L 0 0 0 30"
        fill="none"
        stroke="rgba(255,255,255,0.03)"
        stroke-width="1"
      />
    </pattern>
  </defs>

  <!-- Full background -->
  <rect width="1200" height="200" fill="url(#bg1)" rx="16"/>
  <rect width="1200" height="200" fill="url(#pat1)" rx="16"/>

  <circle
    cx="200"
    cy="100"
    r="100"
    fill="#2563eb"
    opacity="0.2"
    filter="blur(40px)"
  />

  <circle
    cx="950"
    cy="90"
    r="90"
    fill="#38bdf8"
    opacity="0.15"
    filter="blur(35px)"
  />

  <!--
    CONTENT AREA
    Added internal padding:
    left: 80px instead of 60px
    right content moved inward
  -->

  <!-- Left Content -->
  <g transform="translate(120, 0)">

    <text
      x="0"
      y="68"
      font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      font-size="25"
      font-weight="900"
      fill="#ffffff"
      letter-spacing="1"
    >
      MASTERING FINANCIAL
    </text>

    <text
      x="0"
      y="101"
      font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      font-size="25"
      font-weight="900"
      fill="url(#glow1)"
      letter-spacing="1"
    >
      EXCELLENCE
    </text>

    <text
      x="0"
      y="135"
      font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      font-size="12"
      font-weight="500"
      fill="#94a3b8"
      letter-spacing="0.3"
    >
      Navigate Towards Prosperity &amp; Compliance with ProspireUp
    </text>

  </g>

  <!-- Right Cards -->
  <g transform="translate(850, 48) scale(0.92)">

    <!-- Business Strategy -->
    <rect
      width="130"
      height="105"
      rx="12"
      fill="rgba(255,255,255,0.05)"
      stroke="rgba(255,255,255,0.1)"
      stroke-width="1"
    />

    <circle cx="65" cy="38" r="18" fill="#2563eb" opacity="0.3"/>
    <circle cx="65" cy="38" r="13" fill="#3b82f6"/>

    <path
      d="M 65 29 A 9 9 0 0 1 74 38 L 65 38 Z"
      fill="#ffffff"
    />

    <path
      d="M 63 31 A 9 9 0 1 0 71 43 L 63 38 Z"
      fill="#bfdbfe"
    />

    <text
      x="65"
      y="77"
      font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      font-size="11"
      font-weight="700"
      fill="#ffffff"
      text-anchor="middle"
    >
      Business
    </text>

    <text
      x="65"
      y="92"
      font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      font-size="11"
      font-weight="700"
      fill="#ffffff"
      text-anchor="middle"
    >
      Strategy
    </text>

  </g>

  <!-- Regulatory Compliance -->
  <g transform="translate(995, 48) scale(0.92)">

    <rect
      width="130"
      height="105"
      rx="12"
      fill="rgba(255,255,255,0.05)"
      stroke="rgba(255,255,255,0.1)"
      stroke-width="1"
    />

    <circle cx="65" cy="38" r="18" fill="#0284c7" opacity="0.3"/>
    <circle cx="65" cy="38" r="13" fill="#0ea5e9"/>

    <path
      d="M 58 35 L 65 30 L 72 35 L 72 37 L 58 37 Z
         M 59 38 L 62 38 L 62 45 L 59 45 Z
         M 64 38 L 67 38 L 67 45 L 64 45 Z
         M 69 38 L 72 38 L 72 45 L 69 45 Z
         M 57 46 L 73 46 L 73 48 L 57 48 Z"
      fill="#ffffff"
    />

    <text
      x="65"
      y="77"
      font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      font-size="11"
      font-weight="700"
      fill="#ffffff"
      text-anchor="middle"
    >
      Regulatory
    </text>

    <text
      x="65"
      y="92"
      font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      font-size="11"
      font-weight="700"
      fill="#ffffff"
      text-anchor="middle"
    >
      Compliance
    </text>

  </g>

</svg>
`)}`;

const BANNER_2_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 200" width="1200" height="200">
  <defs>
    <linearGradient id="bg2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#13111c"/>
      <stop offset="50%" stop-color="#1e1b4b"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>

    <linearGradient id="glow2" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#818cf8"/>
      <stop offset="100%" stop-color="#c7d2fe"/>
    </linearGradient>

    <pattern id="pat2" width="30" height="30" patternUnits="userSpaceOnUse">
      <path
        d="M 30 0 L 0 0 0 30"
        fill="none"
        stroke="rgba(255,255,255,0.03)"
        stroke-width="1"
      />
    </pattern>
  </defs>

  <!-- Background -->
  <rect width="1200" height="200" fill="url(#bg2)" rx="16"/>
  <rect width="1200" height="200" fill="url(#pat2)" rx="16"/>

  <circle
    cx="240"
    cy="100"
    r="100"
    fill="#6366f1"
    opacity="0.2"
    filter="blur(40px)"
  />

  <!-- Left Content with internal padding -->
  <g transform="translate(120, 0)">

    <text
      x="0"
      y="68"
      font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      font-size="25"
      font-weight="900"
      fill="#ffffff"
      letter-spacing="1"
    >
      FAST-TRACK YOUR
    </text>

    <text
      x="0"
      y="101"
      font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      font-size="25"
      font-weight="900"
      fill="url(#glow2)"
      letter-spacing="1"
    >
      FINANCE CAREER
    </text>

    <text
      x="0"
      y="135"
      font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      font-size="12"
      font-weight="500"
      fill="#94a3b8"
      letter-spacing="0.3"
    >
      Live Mentorship, Mock Interviews &amp; Top Articleship Openings
    </text>

  </g>

  <!-- Right Content with padding -->
  <g transform="translate(850, 48) scale(0.92)">

    <rect
      width="250"
      height="95"
      rx="12"
      fill="rgba(255,255,255,0.05)"
      stroke="rgba(255,255,255,0.1)"
      stroke-width="1"
    />

    <text
      x="22"
      y="38"
      font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      font-size="16"
      font-weight="800"
      fill="#ffffff"
    >
      500+ Top Firms
    </text>

    <text
      x="22"
      y="65"
      font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      font-size="12"
      font-weight="500"
      fill="#c7d2fe"
    >
      Hiring CA Students &amp; Qualifiers Daily
    </text>

  </g>

</svg>
`)}`;


const BANNER_3_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 200" width="1200" height="200">
  <defs>
    <linearGradient id="bg3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#022c22"/>
      <stop offset="50%" stop-color="#064e3b"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>

    <linearGradient id="glow3" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#a7f3d0"/>
    </linearGradient>

    <pattern id="pat3" width="30" height="30" patternUnits="userSpaceOnUse">
      <path
        d="M 30 0 L 0 0 0 30"
        fill="none"
        stroke="rgba(255,255,255,0.03)"
        stroke-width="1"
      />
    </pattern>
  </defs>

  <!-- Background -->
  <rect width="1200" height="200" fill="url(#bg3)" rx="16"/>
  <rect width="1200" height="200" fill="url(#pat3)" rx="16"/>

  <circle
    cx="220"
    cy="100"
    r="100"
    fill="#10b981"
    opacity="0.2"
    filter="blur(40px)"
  />

  <!-- Left Content with internal padding -->
  <g transform="translate(120, 0)">

    <text
      x="0"
      y="68"
      font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      font-size="25"
      font-weight="900"
      fill="#ffffff"
      letter-spacing="1"
    >
      FREELANCE TAX &amp; AUDIT
    </text>

    <text
      x="0"
      y="101"
      font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      font-size="25"
      font-weight="900"
      fill="url(#glow3)"
      letter-spacing="1"
    >
      HIGH-PAYING GIGS
    </text>

    <text
      x="0"
      y="135"
      font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      font-size="12"
      font-weight="500"
      fill="#94a3b8"
      letter-spacing="0.3"
    >
      Monetize your expertise with verified clients across India
    </text>

  </g>

  <!-- Right Content with padding -->
  <g transform="translate(850, 48) scale(0.92)">

    <rect
      width="250"
      height="95"
      rx="12"
      fill="rgba(255,255,255,0.05)"
      stroke="rgba(255,255,255,0.1)"
      stroke-width="1"
    />

    <text
      x="22"
      y="38"
      font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      font-size="16"
      font-weight="800"
      fill="#ffffff"
    >
      Verified Escrow
    </text>

    <text
      x="22"
      y="65"
      font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      font-size="12"
      font-weight="500"
      fill="#a7f3d0"
    >
      Guaranteed timely payouts on all jobs
    </text>

  </g>

</svg>
`)}`;



const BANNER_1_MOBILE_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 180" width="420" height="180">
  <defs>
    <linearGradient id="bg1m" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#091124"/>
      <stop offset="60%" stop-color="#14213d"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="glow1m" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#3b82f6"/>
      <stop offset="100%" stop-color="#60a5fa"/>
    </linearGradient>
  </defs>
  <rect width="420" height="180" fill="url(#bg1m)" rx="12"/>
  <circle cx="90" cy="90" r="80" fill="#2563eb" opacity="0.22" filter="blur(30px)"/>
  <circle cx="340" cy="80" r="70" fill="#38bdf8" opacity="0.15" filter="blur(25px)"/>
  <text x="24" y="48" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="18" font-weight="900" fill="#ffffff" letter-spacing="0.5">
    MASTERING FINANCIAL
  </text>
  <text x="24" y="74" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="18" font-weight="900" fill="url(#glow1m)" letter-spacing="0.5">
    EXCELLENCE
  </text>
  <text x="24" y="102" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="500" fill="#94a3b8">
    Prosperity &amp; Compliance with ProspireUp
  </text>
  <g transform="translate(24, 122)">
    <rect width="116" height="26" rx="6" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
    <circle cx="16" cy="13" r="5" fill="#3b82f6"/>
    <text x="64" y="17" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="9" font-weight="700" fill="#ffffff" text-anchor="middle">
      Business Strategy
    </text>
  </g>
  <g transform="translate(148, 122)">
    <rect width="132" height="26" rx="6" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
    <circle cx="16" cy="13" r="5" fill="#0ea5e9"/>
    <text x="74" y="17" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="9" font-weight="700" fill="#ffffff" text-anchor="middle">
      Regulatory Compliance
    </text>
  </g>
</svg>
`)}`;

const BANNER_2_MOBILE_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 180" width="420" height="180">
  <defs>
    <linearGradient id="bg2m" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#13111c"/>
      <stop offset="60%" stop-color="#1e1b4b"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="glow2m" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#818cf8"/>
      <stop offset="100%" stop-color="#c7d2fe"/>
    </linearGradient>
  </defs>
  <rect width="420" height="180" fill="url(#bg2m)" rx="12"/>
  <circle cx="100" cy="80" r="80" fill="#6366f1" opacity="0.22" filter="blur(30px)"/>
  <text x="24" y="48" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="18" font-weight="900" fill="#ffffff" letter-spacing="0.5">
    FAST-TRACK YOUR
  </text>
  <text x="24" y="74" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="18" font-weight="900" fill="url(#glow2m)" letter-spacing="0.5">
    FINANCE CAREER
  </text>
  <text x="24" y="102" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="500" fill="#94a3b8">
    Live Mentorship &amp; Top Articleship Openings
  </text>
  <g transform="translate(24, 122)">
    <rect width="180" height="26" rx="6" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
    <text x="90" y="17" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="9.5" font-weight="700" fill="#c7d2fe" text-anchor="middle">
      500+ Top Firms Hiring Daily
    </text>
  </g>
</svg>
`)}`;

const BANNER_3_MOBILE_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 180" width="420" height="180">
  <defs>
    <linearGradient id="bg3m" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#022c22"/>
      <stop offset="60%" stop-color="#064e3b"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="glow3m" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#a7f3d0"/>
    </linearGradient>
  </defs>
  <rect width="420" height="180" fill="url(#bg3m)" rx="12"/>
  <circle cx="100" cy="80" r="80" fill="#10b981" opacity="0.22" filter="blur(30px)"/>
  <text x="24" y="48" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="18" font-weight="900" fill="#ffffff" letter-spacing="0.5">
    FREELANCE TAX &amp; AUDIT
  </text>
  <text x="24" y="74" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="18" font-weight="900" fill="url(#glow3m)" letter-spacing="0.5">
    HIGH-PAYING GIGS
  </text>
  <text x="24" y="102" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="500" fill="#94a3b8">
    Monetize your expertise with verified clients
  </text>
  <g transform="translate(24, 122)">
    <rect width="130" height="26" rx="6" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
    <text x="65" y="17" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="9.5" font-weight="700" fill="#a7f3d0" text-anchor="middle">
      Verified Escrow
    </text>
  </g>
</svg>
`)}`;

export const DEFAULT_CAROUSEL_BANNERS: CarouselBannerItem[] = [
  {
    id: 'banner-1',
    imageUrl: BANNER_1_SVG,
    mobileImageUrl: BANNER_1_MOBILE_SVG,
    altText: 'Mastering Financial Excellence - Navigate Towards Prosperity & Compliance',
  },
  {
    id: 'banner-2',
    imageUrl: BANNER_2_SVG,
    mobileImageUrl: BANNER_2_MOBILE_SVG,
    altText: 'Fast-track Your Finance Career - 500+ Top Firms Hiring',
  },
  {
    id: 'banner-3',
    imageUrl: BANNER_3_SVG,
    mobileImageUrl: BANNER_3_MOBILE_SVG,
    altText: 'Freelance Tax & Audit High-Paying Gigs - Verified Escrow',
  },
];

/**
 * Default sample candidate profile metadata.
 */
export const DEFAULT_CANDIDATE_PROFILE: CandidateUserProfile = {
  name: 'Shubham Singh',
  email: 'shubham.singh@example.com',
  role: 'CA Aspirant',
  unreadNotificationsCount: 2,
  unreadMessagesCount: 3,
  cartItemsCount: 1,
  bookmarkedCount: 4,
};
