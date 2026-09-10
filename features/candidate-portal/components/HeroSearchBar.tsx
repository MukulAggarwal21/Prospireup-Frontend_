'use client';

/**
 * @file HeroSearchBar.tsx
 * @description Floating hero search bar docked right below the carousel banner.
 * On mobile (<md), collapses into a single search input with a filter trigger
 * that opens an elegant bottom sheet modal. On desktop (md+), expands into
 * a full horizontal multi-criteria search bar.
 */

import React, { useState } from 'react';
import {
  Search,
  MapPin,
  SlidersHorizontal,
  Briefcase,
  ChevronDown,
  X,
  RotateCcw,
} from 'lucide-react';
import { HERO_SEARCH_CATEGORIES } from '../constants/candidate-portal.constants';
import type { HeroSearchFilterState } from '../types/candidate-portal.types';

interface HeroSearchBarProps {
  onSearch?: (filters: HeroSearchFilterState) => void;
  onFilterToggle?: () => void;
  className?: string;
}

export function HeroSearchBar({
  onSearch,
  onFilterToggle,
  className = '',
}: HeroSearchBarProps) {
  const [category, setCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);

  const activeFiltersCount = (category ? 1 : 0) + (location ? 1 : 0);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsFilterSheetOpen(false);
    onSearch?.({
      category,
      searchQuery,
      location,
    });
  };

  const handleClearFilters = () => {
    setCategory('');
    setLocation('');
  };

  const handleOpenFilterSheet = () => {
    setIsFilterSheetOpen(true);
    onFilterToggle?.();
  };

  return (
    <>
      <div
        className={`w-full bg-white rounded-sm sm:rounded-lg border border-slate-200/90 shadow-md sm:shadow-lg shadow-slate-200/50 p-1.5 sm:p-2.5 transition-all ${className}`}
      >
        {/* ─── MOBILE VIEW (< md): Single search input + filter modal trigger ─── */}
        <div className="flex md:hidden items-center gap-1.5 w-full">
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 flex-1 min-w-0 px-2.5 py-1.5 bg-slate-50/80 rounded-lg border border-slate-100"
          >
            <Search size={16} className="text-slate-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search courses, jobs, mentors..."
              className="w-full bg-transparent text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-slate-400 hover:text-slate-600 p-0.5"
                aria-label="Clear search text"
              >
                <X size={13} />
              </button>
            )}
          </form>

          {/* Filter button with badge */}
          <button
            type="button"
            onClick={handleOpenFilterSheet}
            aria-label="Open filter options"
            className={`relative flex items-center justify-center p-2.5 rounded-lg border transition-colors ${activeFiltersCount > 0
              ? 'bg-blue-50 border-blue-200 text-blue-600'
              : 'bg-slate-50 hover:bg-slate-100 border-slate-200/70 text-slate-600'
              }`}
          >
            <SlidersHorizontal size={16} />
            {activeFiltersCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center shadow-xs">
                {activeFiltersCount}
              </span>
            )}
          </button>

          {/* Primary CTA on mobile */}
          <button
            type="button"
            onClick={() => handleSubmit()}
            aria-label="Submit search"
            className="flex items-center justify-center px-3.5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-xs shadow-sm shadow-blue-500/20 active:scale-95 transition-all shrink-0"
          >
            Find
          </button>
        </div>

        {/* ─── DESKTOP VIEW (md+): Full horizontal multi-field search bar ─── */}
        <form
          onSubmit={handleSubmit}
          className="hidden md:flex items-center gap-0 divide-x divide-slate-100 w-full"
        >
          {/* Category Select */}
          <div className="relative flex items-center px-3 py-1 w-[22%] shrink-0">
            <Briefcase size={16} className="text-blue-600 shrink-0 mr-2" />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-transparent text-xs lg:text-sm font-medium text-slate-700 focus:outline-none appearance-none cursor-pointer pr-6 py-1 truncate"
              aria-label="Filter by Category"
            >
              {HERO_SEARCH_CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
            <ChevronDown
              size={14}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
          </div>

          {/* Search Query Input */}
          <div className="flex items-center px-3 py-1 flex-1 min-w-0">
            <Search size={16} className="text-slate-400 shrink-0 mr-2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by: Courses, Books, Test series, Mentors..."
              className="w-full bg-transparent text-xs lg:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none py-1"
            />
          </div>

          {/* Location Input */}
          <div className="flex items-center px-3 py-1 w-[20%] shrink-0">
            <MapPin size={16} className="text-slate-400 shrink-0 mr-2" />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location"
              className="w-full bg-transparent text-xs lg:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none py-1 truncate"
            />
          </div>

          {/* Actions: Filters toggle & Find CTA */}
          <div className="flex items-center justify-end gap-2 pl-2 shrink-0">
            <button
              type="button"
              onClick={handleOpenFilterSheet}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors focus:outline-none"
            >
              <SlidersHorizontal size={14} />
              <span>Filters</span>
              {activeFiltersCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.2 bg-blue-100 text-blue-700 text-[10px] font-bold rounded-full">
                  {activeFiltersCount}
                </span>
              )}
            </button>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-xs sm:text-sm tracking-wide shadow-md shadow-blue-500/20 transition-all active:scale-[0.98] focus:outline-none"
            >
              Find Job
            </button>
          </div>
        </form>
      </div>

      {/* ─── MOBILE BOTTOM SHEET / MODAL FOR FILTERS ─── */}
      {isFilterSheetOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-xs p-0 sm:p-4 animate-in fade-in duration-200">
          {/* Backdrop dismiss */}
          <div
            className="absolute inset-0"
            onClick={() => setIsFilterSheetOpen(false)}
            aria-hidden="true"
          />

          {/* Sheet container */}
          <div className="relative w-full sm:max-w-md bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl p-5 border border-slate-100 z-10 max-h-[85vh] overflow-y-auto animate-in slide-in-from-bottom-5 sm:zoom-in-95 duration-200">
            {/* Sheet grab handle on mobile */}
            <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mb-4 sm:hidden" />

            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <SlidersHorizontal size={18} className="text-blue-600" />
                <h3 className="text-sm sm:text-base font-bold text-slate-800">
                  Filter Search
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsFilterSheetOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                aria-label="Close filter modal"
              >
                <X size={18} />
              </button>
            </div>

            {/* Filter controls */}
            <div className="py-4 space-y-4">
              {/* Category */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Category
                </label>
                <div className="relative">
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 appearance-none pr-8 cursor-pointer"
                  >
                    {HERO_SEARCH_CATEGORIES.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={15}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                  />
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Location
                </label>
                <div className="relative flex items-center">
                  <MapPin
                    size={16}
                    className="absolute left-3 text-slate-400 pointer-events-none"
                  />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Mumbai, Delhi NCR, Remote..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={handleClearFilters}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold text-xs transition-colors"
              >
                <RotateCcw size={13} />
                Reset
              </button>
              <button
                type="button"
                onClick={() => handleSubmit()}
                className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-xs sm:text-sm shadow-md shadow-blue-500/20 transition-all active:scale-[0.98]"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
