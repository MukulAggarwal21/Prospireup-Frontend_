'use client';

/**
 * @file CandidateHeader.tsx
 * @description Top header for Candidate / Student Portal.
 * Uses Lucide icons for all action buttons (Cart, Bell, Mail, Bookmark),
 * clean branding logo, notification dots, and interactive user profile menu.
 */

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShoppingCart,
  Bell,
  Mail,
  Bookmark,
  User,
  LogOut,
  Settings,
  ChevronDown,
  Menu,
  X,
  GraduationCap,
} from 'lucide-react';
import type { CandidateUserProfile } from '../types/candidate-portal.types';
import { DEFAULT_CANDIDATE_PROFILE } from '../constants/candidate-portal.constants';
import { useAuth } from '@/providers/auth-provider';

interface CandidateHeaderProps {
  userProfile?: CandidateUserProfile;
  onCartClick?: () => void;
  onNotificationsClick?: () => void;
  onMessagesClick?: () => void;
  onBookmarksClick?: () => void;
}

export function CandidateHeader({
  userProfile = DEFAULT_CANDIDATE_PROFILE,
  onCartClick,
  onNotificationsClick,
  onMessagesClick,
  onBookmarksClick,
}: CandidateHeaderProps) {
  const router = useRouter();
  const { logout, user } = useAuth();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node)
      ) {
        setShowProfileMenu(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  const displayName = user
    ? `${user.firstName || ''} ${user.lastName || ''}`.trim() || userProfile.name
    : userProfile.name;
  const displayEmail = user?.email || userProfile.email;
  const displayRole = user?.role
    ? user.role.replace(/_/g, ' ')
    : userProfile.role;

  const handleLogout = () => {
    setShowProfileMenu(false);
    logout();
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-3">
          <Link
            href="/home/candidate"
            className="flex items-center gap-2 group transition-transform active:scale-95"
          >
            <div className="relative w-64 sm:w-36 h-18">
              <Image
                src="/assets/logowithoutback.png"
                alt="ProspireUp Logo"
                fill
                priority
                className="object-contain object-left"
                sizes="(max-width: 640px) 130px, 150px"
              />
            </div>
          </Link>
        </div>

        {/* Right: Action Icons & Profile (Desktop) */}
        <div className="hidden md:flex items-center gap-2 lg:gap-3">
          {/* Shopping Cart */}
          <button
            type="button"
            onClick={onCartClick}
            aria-label="Shopping Cart"
            className="relative p-2.5 rounded-full text-slate-600 hover:text-blue-600 hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <ShoppingCart size={19} />
            {userProfile.cartItemsCount && userProfile.cartItemsCount > 0 ? (
              <span className="absolute top-1 right-1 w-4 h-4 bg-blue-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm">
                {userProfile.cartItemsCount}
              </span>
            ) : null}
          </button>

          {/* Notifications */}
          <button
            type="button"
            onClick={onNotificationsClick}
            aria-label="Notifications"
            className="relative p-2.5 rounded-full text-slate-600 hover:text-blue-600 hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <Bell size={19} />
            {userProfile.unreadNotificationsCount && userProfile.unreadNotificationsCount > 0 ? (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white animate-pulse" />
            ) : null}
          </button>

          {/* Messages / Mail */}
          <button
            type="button"
            onClick={onMessagesClick}
            aria-label="Messages"
            className="relative p-2.5 rounded-full text-slate-600 hover:text-blue-600 hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <Mail size={19} />
            {userProfile.unreadMessagesCount && userProfile.unreadMessagesCount > 0 ? (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full ring-2 ring-white" />
            ) : null}
          </button>

          {/* Bookmarks */}
          <button
            type="button"
            onClick={onBookmarksClick}
            aria-label="Saved Bookmarks"
            className="p-2.5 rounded-full text-slate-600 hover:text-blue-600 hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <Bookmark size={19} />
          </button>

          {/* Divider */}
          <div className="h-6 w-px bg-slate-200 mx-1" />

          {/* User Profile Avatar & Dropdown */}
          <div className="relative" ref={profileMenuRef}>
            <button
              type="button"
              onClick={() => setShowProfileMenu((prev) => !prev)}
              className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1 rounded-sm hover:bg-slate-100 transition-colors border border-transparent hover:border-slate-200 focus:outline-none"
            >
              {/* Avatar circle with online indicator */}
              <div className="relative w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs ring-2 ring-blue-500/20 ">
                {userProfile.avatarUrl ? (
                  <Image
                    src={userProfile.avatarUrl}
                    alt={displayName}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <span>{displayName.charAt(0).toUpperCase()}</span>
                )}
                {/* Active green dot */}
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full" />
              </div>

              <div className="text-left hidden lg:block">
                <p className="text-xs font-semibold text-slate-800 leading-tight">
                  {displayName}
                </p>
                <p className="text-[10px] text-slate-400 capitalize">{displayRole}</p>
              </div>

              <ChevronDown
                size={14}
                className={`text-slate-400 transition-transform duration-200 ${showProfileMenu ? 'rotate-180 text-blue-600' : ''
                  }`}
              />
            </button>

            {/* Profile Dropdown Menu */}
            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-100 py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="px-4 py-2.5 border-b border-slate-100">
                  <p className="text-sm font-semibold text-slate-900">{displayName}</p>
                  <p className="text-xs text-slate-400 truncate">{displayEmail}</p>
                </div>

                <div className="py-1">
                  <button
                    type="button"
                    onClick={() => {
                      setShowProfileMenu(false);
                      router.push('/home/candidate');
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors"
                  >
                    <User size={15} />
                    My Profile
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowProfileMenu(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors"
                  >
                    <Settings size={15} />
                    Account Settings
                  </button>
                </div>

                <div className="border-t border-slate-100 pt-1">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <LogOut size={15} />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile: Hamburger Button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Mobile Menu"
            className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer — Rendered into document.body via Portal to escape header backdrop-filter containing block */}
      {mounted && createPortal(
        <>
          {/* Mobile Drawer — Backdrop (z-[100], covers full viewport behind drawer) */}
          <div
            className={`fixed inset-0 z-[100] md:hidden bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
              }`}
            onClick={closeMobileMenu}
            aria-hidden="true"
          />

          {/* Mobile Drawer — Panel (z-[101]) */}
          <div
            ref={mobileDrawerRef}
            className={`fixed top-0 right-0 z-[101] h-screen w-[60%] max-w-[240px] md:hidden
              flex flex-col
              border-l border-slate-200 shadow-2xl
              transition-transform duration-300 ease-in-out
              ${mobileMenuOpen ? 'translate-x-0 pointer-events-auto' : 'translate-x-full pointer-events-none'}`}
            style={{ backgroundColor: '#ffffff', willChange: 'transform' }}
          >
            {/* Compact close button row */}
            <div className="flex items-center justify-end px-3 pt-3 pb-2">
              <button
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close Menu"
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* User info */}
            <div className="flex items-center gap-2.5 px-4 py-3 border-b border-slate-100" style={{ backgroundColor: '#f8fafc' }}>
              <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs shrink-0">
                {displayName.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-900 truncate">{displayName}</p>
                <p className="text-[10px] text-slate-400 truncate">{displayEmail}</p>
              </div>
            </div>

            {/* Menu List */}
            <nav className="flex-1 overflow-y-auto" style={{ backgroundColor: '#ffffff' }}>
              <p className="px-4 pt-3 pb-1 text-[9px] font-semibold text-slate-400 uppercase tracking-widest">
                Quick Actions
              </p>

              <button
                type="button"
                onClick={() => { onCartClick?.(); closeMobileMenu(); }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-[13px] font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors text-left"
              >
                <ShoppingCart size={17} className="text-slate-400 shrink-0" />
                <span>Cart</span>
                {userProfile.cartItemsCount && userProfile.cartItemsCount > 0 ? (
                  <span className="ml-auto px-1.5 py-0.5 text-[10px] font-bold bg-blue-600 text-white rounded-full">
                    {userProfile.cartItemsCount}
                  </span>
                ) : null}
              </button>

              <button
                type="button"
                onClick={() => { onNotificationsClick?.(); closeMobileMenu(); }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-[13px] font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors text-left"
              >
                <Bell size={17} className="text-slate-400 shrink-0" />
                <span>Alerts</span>
                {userProfile.unreadNotificationsCount && userProfile.unreadNotificationsCount > 0 ? (
                  <span className="ml-auto w-2 h-2 bg-red-500 rounded-full" />
                ) : null}
              </button>

              <button
                type="button"
                onClick={() => { onMessagesClick?.(); closeMobileMenu(); }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-[13px] font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors text-left"
              >
                <Mail size={17} className="text-slate-400 shrink-0" />
                <span>Inbox</span>
                {userProfile.unreadMessagesCount && userProfile.unreadMessagesCount > 0 ? (
                  <span className="ml-auto w-2 h-2 bg-blue-500 rounded-full" />
                ) : null}
              </button>

              <button
                type="button"
                onClick={() => { onBookmarksClick?.(); closeMobileMenu(); }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-[13px] font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors text-left"
              >
                <Bookmark size={17} className="text-slate-400 shrink-0" />
                <span>Saved</span>
              </button>

              <div className="mx-5 my-1 border-t border-slate-100" />

              <p className="px-4 pt-2 pb-1 text-[9px] font-semibold text-slate-400 uppercase tracking-widest">
                Account
              </p>

              <button
                type="button"
                onClick={() => { closeMobileMenu(); }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-[13px] font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors text-left"
              >
                <User size={17} className="text-slate-400 shrink-0" />
                <span>My Profile</span>
              </button>

              <button
                type="button"
                onClick={() => { closeMobileMenu(); }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-[13px] font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors text-left"
              >
                <Settings size={17} className="text-slate-400 shrink-0" />
                <span>Account Settings</span>
              </button>
            </nav>

            {/* Sign Out — pinned to bottom */}
            <div className="px-5 py-4 border-t border-slate-100" style={{ backgroundColor: '#ffffff' }}>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2.5 py-2.5 rounded-lg text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors"
              >
                <LogOut size={16} />
                Sign Out
              </button>
            </div>
          </div>
        </>,
        document.body
      )}
    </header>
  );
}
