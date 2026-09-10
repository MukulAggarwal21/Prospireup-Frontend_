'use client';

/**
 * @file CandidatePortalShell.tsx
 * @description Master Coordinator Component for Candidate / Student Portal.
 * Brings together CandidateHeader, 6s Image Carousel, Floating Hero Search Bar,
 * Website-style SubNav tabs, and active feature view.
 */

import React, { useState } from 'react';
import { CandidateHeader } from './CandidateHeader';
import { HeroCarousel } from './HeroCarousel';
import { HeroSearchBar } from './HeroSearchBar';
import { CandidateSubNav } from './CandidateSubNav';
import type {
  CandidateNavTabId,
  HeroSearchFilterState,
} from '../types/candidate-portal.types';

// Tab views imported from their respective domain feature folders
import { CandidateDashboardView } from '@/features/dashboard/candidate/CandidateDashboardView';
import { CandidateCoursesView } from '@/features/courses/candidate/CandidateCoursesView';
import { CandidateInterviewsView } from '@/features/interviews/candidate/CandidateInterviewsView';
import { CandidateJobsView } from '@/features/jobs/candidate/CandidateJobsView';
import { CandidateFreelanceView } from '@/features/freelancing/candidate/CandidateFreelanceView';
import { CandidateBlogView } from '@/features/blog/candidate/CandidateBlogView';
import { CandidateToolsView } from '@/features/tools/candidate/CandidateToolsView';

export function CandidatePortalShell() {
  const [activeTab, setActiveTab] = useState<CandidateNavTabId>('dashboard');

  const handleSearch = (filters: HeroSearchFilterState) => {
    console.log('[CandidatePortal] Search triggered with filters:', filters);
    // Prepared for backend search wiring
  };

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <CandidateDashboardView />;
      case 'courses':
        return <CandidateCoursesView />;
      case 'interviews':
        return <CandidateInterviewsView />;
      case 'jobs':
        return <CandidateJobsView />;
      case 'freelance':
        return <CandidateFreelanceView />;
      case 'blogs':
        return <CandidateBlogView />;
      case 'tools':
        return <CandidateToolsView />;
      default:
        return <CandidateDashboardView />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col antialiased bg-slate-50/30 overflow-x-hidden no-scrollbar">
      {/* 1. Header (Lucide icons, notifications, profile dropdown) */}
      <CandidateHeader />

      {/* 2. Main Portal Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 pt-2 sm:pt-5 pb-12 sm:pb-16">
        {/* Banner + Floating Search Section */}
        <div className="relative w-full">
          {/* 6-second auto-rotating pure image carousel with mobile crops */}
          <HeroCarousel />

          {/* Floating Search Bar docked right below the banner on mobile, floating on desktop */}
          <div className="mt-2 sm:-mt-5 md:-mt-6 relative z-30 px-0 sm:px-4">
            <HeroSearchBar onSearch={handleSearch} />
          </div>
        </div>

        {/* 3. Horizontal Website-style Sub Navigation Line */}
        <div className="pt-2 sm:pt-3">
          <CandidateSubNav
            activeTab={activeTab}
            onTabChange={(tabId) => setActiveTab(tabId)}
          />
        </div>

        {/* 4. Active Sub-Page Content Area */}
        <div className="w-fully transition-opacity duration-200">
          {renderActiveView()}
        </div>
      </main>
    </div>
  );
}
