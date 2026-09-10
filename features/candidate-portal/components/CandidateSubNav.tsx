'use client';

/**
 * @file CandidateSubNav.tsx
 * @description Website-style horizontal sub-navigation line for the Candidate Portal.
 * Renders tabs: All Courses, Dashboard, Interviews, Apply For Job, Freelance Work, Blogs, Tools.
 * Features touch-scrolling with left/right scroll-fade indicators, auto-centering
 * of the active tab, and responsive Tailwind styling.
 */

import React, { useRef, useState, useEffect, useCallback } from 'react';
import type { CandidateNavTabId, CandidateNavTabItem } from '../types/candidate-portal.types';
import { CANDIDATE_NAV_TABS } from '../constants/candidate-portal.constants';

interface CandidateSubNavProps {
  activeTab: CandidateNavTabId;
  onTabChange: (tabId: CandidateNavTabId) => void;
  tabs?: CandidateNavTabItem[];
  className?: string;
}

export function CandidateSubNav({
  activeTab,
  onTabChange,
  tabs = CANDIDATE_NAV_TABS,
  className = '',
}: CandidateSubNavProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeTabRef = useRef<HTMLButtonElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 4);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    checkScroll();
    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);

    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [checkScroll]);

  // Smoothly center the active tab into viewport when active tab changes
  useEffect(() => {
    if (activeTabRef.current) {
      activeTabRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [activeTab]);

  return (
    <nav
      className={`relative w-full bg-white border-b border-slate-200/80 transition-all ${className}`}
      aria-label="Candidate Portal Sub Navigation"
    >
      <div className="relative max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
        {/* Left scroll-fade gradient mask (appears on mobile when scrolled right) */}
        <div
          className={`pointer-events-none absolute left-0 top-0 bottom-0 w-6 sm:w-10 bg-gradient-to-r from-white via-white/80 to-transparent z-10 transition-opacity duration-200 ${canScrollLeft ? 'opacity-100' : 'opacity-0'
            }`}
          aria-hidden="true"
        />

        {/* Right scroll-fade gradient mask (indicates more tabs to right) */}
        <div
          className={`pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-12 bg-gradient-to-l from-white via-white/80 to-transparent z-10 transition-opacity duration-200 ${canScrollRight ? 'opacity-100' : 'opacity-0'
            }`}
          aria-hidden="true"
        />

        {/* Horizontal scroll container */}
        <div
          ref={containerRef}
          className="overflow-x-auto no-scrollbar scroll-smooth"
        >
          <div className="flex items-center justify-start md:justify-center min-w-full w-max gap-1 sm:gap-4 md:gap-6 lg:gap-8 px-2 sm:px-4 py-0.5">
            {tabs.map((tab) => {
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  ref={isActive ? activeTabRef : null}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`relative shrink-0 py-2.5 sm:py-3.5 px-3 sm:px-3 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus:outline-none select-none rounded-md ${isActive
                    ? 'text-blue-600 font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                    }`}
                >
                  <span>{tab.label}</span>

                  {/* Badge if present */}
                  {tab.badge !== undefined && (
                    <span
                      className={`ml-1.5 px-1.5 py-0.5 text-[10px] font-bold rounded-full ${isActive
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-200 text-slate-700'
                        }`}
                    >
                      {tab.badge}
                    </span>
                  )}

                  {/* Active Indicator Underline */}
                  {isActive && (
                    <span className="absolute bottom-0 left-1 right-1 sm:left-0 sm:right-0 h-[2.5px] bg-blue-600 rounded-full" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
