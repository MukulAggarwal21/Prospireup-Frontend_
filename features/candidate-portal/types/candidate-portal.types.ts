/**
 * @file candidate-portal.types.ts
 * @description Type definitions for the Candidate Portal shell,
 * sub-navigation tabs, image carousel banners, and hero search filters.
 */

export type CandidateNavTabId =
  | 'courses'
  | 'dashboard'
  | 'interviews'
  | 'jobs'
  | 'freelance'
  | 'blogs'
  | 'tools';

export interface CandidateNavTabItem {
  id: CandidateNavTabId;
  label: string;
  badge?: string | number;
}

export interface CarouselBannerItem {
  id: string;
  imageUrl: string;
  mobileImageUrl?: string;
  altText: string;
  href?: string;
  target?: '_blank' | '_self';
}

export interface HeroSearchFilterState {
  category: string;
  searchQuery: string;
  location: string;
}

export interface CandidateUserProfile {
  name: string;
  email: string;
  role: string;
  avatarUrl?: string;
  unreadNotificationsCount?: number;
  unreadMessagesCount?: number;
  cartItemsCount?: number;
  bookmarkedCount?: number;
}
