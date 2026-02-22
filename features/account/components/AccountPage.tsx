import React, { useState } from 'react';
import { Menu, Bell } from 'lucide-react';
import { useProfile } from '@/hooks';
import type { CompanyProfile } from '@/services/profile.service';
import ProfileHeader from './ProfileHeader';
import ProfileTabs from './ProfileTabs';
import OverviewSection from './OverviewSection';
import SecuritySection from './SecuritySection';
import NotificationsSection from './NotificationsSection';
import ProfileEditSection from './ProfileEditSection';

/**
 * AccountPage — Main container for the Account/Company Details page.
 *
 * Architecture:
 * - All data is loaded on mount via useProfile hook
 * - Tabs switch instantly (no refetching)
 * - Sections are conditionally rendered (not unmounted) for perf
 * - Edit mode replaces the overview tab with ProfileEditSection
 */
const AccountPage = () => {
    // In Next.js App Router, sidebar toggle is handled by the parent layout
    const onToggleLeftSidebar = () => { };

    const [activeTab, setActiveTab] = useState('overview');

    const {
        loading,
        error,
        profile,
        security,
        notifications,
        savingSecurity,
        savingNotifications,
        passwordState,
        isEditing,
        setIsEditing,
        updateProfile,
        toggleSecurity,
        toggleNotification,
        handleChangePassword,
        resetPasswordState,
    } = useProfile();

    // ── Edit Mode Handlers ──
    const handleEditClick = () => {
        setIsEditing(true);
        setActiveTab('overview'); // Ensure we're on overview when editing
    };

    const handleCancelEdit = () => {
        setIsEditing(false);
    };

    const handleSaveEdit = async (updates: Partial<CompanyProfile>) => {
        const result = await updateProfile(updates);
        return result;
    };

    // ── Loading State ──
    if (loading) {
        return (
            <div className="flex-1 h-full bg-white flex flex-col overflow-hidden">
                <TopBar onToggleLeftSidebar={onToggleLeftSidebar} isEditing={false} />
                <div className="flex-1 overflow-y-auto no-scrollbar p-6">
                    <LoadingSkeleton />
                </div>
            </div>
        );
    }

    // ── Error State ──
    if (error) {
        return (
            <div className="flex-1 h-full bg-white flex flex-col overflow-hidden">
                <TopBar onToggleLeftSidebar={onToggleLeftSidebar} isEditing={false} />
                <div className="flex-1 overflow-y-auto no-scrollbar p-6">
                    <div className="flex flex-col items-center justify-center py-20">
                        <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-4">
                            <svg className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-zinc-700 mb-1">Something went wrong</h3>
                        <p className="text-sm text-zinc-500 mb-4">{error}</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="px-4 py-2 bg-[#2d3282] text-white text-sm font-medium rounded-lg hover:bg-[#222770] transition-colors"
                        >
                            Try Again
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 h-full bg-white flex flex-col overflow-hidden">
            {/* Top Bar — shows "Company Profile / Edit" when editing */}
            <TopBar onToggleLeftSidebar={onToggleLeftSidebar} isEditing={isEditing} />

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto no-scrollbar">
                {isEditing ? (
                    /* ═══ EDIT MODE ═══ */
                    <div className="px-4 md:px-6">
                        <div className="bg-white rounded-xl border border-zinc-100 shadow-sm overflow-hidden">
                            <ProfileEditSection
                                profile={profile}
                                onSave={handleSaveEdit}
                                onCancel={handleCancelEdit}
                            />
                        </div>
                    </div>
                ) : (
                    /* ═══ VIEW MODE ═══ */
                    <>
                        {/* Profile Header */}
                        <div className="px-4 md:px-6">
                            <div className="bg-white rounded-xl border border-zinc-100 shadow-sm overflow-hidden">
                                <ProfileHeader profile={profile} onEditClick={handleEditClick} />
                                <ProfileTabs
                                    activeTab={activeTab}
                                    onTabChange={setActiveTab}
                                    onEditClick={handleEditClick}
                                />
                            </div>
                        </div>

                        {/* Tab Content */}
                        <div className="px-4 md:px-6 py-6">
                            {activeTab === 'overview' && (
                                <OverviewSection profile={profile} />
                            )}
                            {activeTab === 'security' && (
                                <SecuritySection
                                    security={security}
                                    savingSecurity={savingSecurity}
                                    onToggle={toggleSecurity}
                                    passwordState={passwordState}
                                    onChangePassword={handleChangePassword}
                                    onResetPasswordState={resetPasswordState}
                                />
                            )}
                            {activeTab === 'notifications' && (
                                <NotificationsSection
                                    notifications={notifications}
                                    savingNotifications={savingNotifications}
                                    onToggle={toggleNotification}
                                />
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

/* ─── Top Bar — Consistent with Dashboard & Support ──── */

interface TopBarProps {
    onToggleLeftSidebar: () => void;
    isEditing: boolean;
}

const TopBar = ({ onToggleLeftSidebar, isEditing }: TopBarProps) => (
    <div className="h-[60px] flex items-center justify-between px-4 md:px-6 shrink-0 bg-white z-20">
        <div className="flex items-center gap-3 text-zinc-400">
            <div
                onClick={onToggleLeftSidebar}
                className="xl:cursor-default cursor-pointer xl:pointer-events-none hover:text-zinc-600 transition-colors"
            >
                <Menu size={18} />
            </div>
            <svg className="w-4 h-4 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span className="text-[13px] text-zinc-400 font-normal">
                {isEditing ? (
                    <>
                        Company Profile{' '}
                        <span className="text-zinc-300">/</span>{' '}
                        <span className="text-zinc-600 font-medium">Edit</span>
                    </>
                ) : (
                    'Account/Company Profile'
                )}
            </span>
        </div>
        <div className="flex items-center gap-5">
            <div className="relative cursor-pointer hover:text-zinc-600 transition-colors">
                <Bell size={18} className="text-zinc-400" />
                <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-red-500 rounded-full border border-white translate-x-0.5 -translate-y-0.5"></div>
            </div>
        </div>
    </div>
);

/* ─── Loading Skeleton ───────────────────────────────── */

const LoadingSkeleton = () => (
    <div className="space-y-4 animate-pulse">
        {/* Cover skeleton */}
        <div className="bg-white rounded-xl border border-zinc-100 overflow-hidden">
            <div className="h-[200px] bg-zinc-200 rounded-t-xl" />
            <div className="px-6 py-6">
                <div className="flex items-start gap-4">
                    <div className="w-[120px] h-[120px] rounded-2xl bg-zinc-200 -mt-16" />
                    <div className="flex-1 space-y-3 pt-2">
                        <div className="h-5 w-40 bg-zinc-200 rounded" />
                        <div className="h-4 w-64 bg-zinc-100 rounded" />
                        <div className="flex gap-2">
                            <div className="h-7 w-16 bg-zinc-100 rounded" />
                            <div className="h-7 w-24 bg-zinc-100 rounded" />
                            <div className="h-7 w-28 bg-zinc-100 rounded" />
                        </div>
                    </div>
                </div>
            </div>
            {/* Tab bar skeleton */}
            <div className="px-6 border-t border-zinc-100 py-3 flex gap-6">
                <div className="h-4 w-16 bg-zinc-100 rounded" />
                <div className="h-4 w-16 bg-zinc-100 rounded" />
                <div className="h-4 w-20 bg-zinc-100 rounded" />
            </div>
        </div>
        {/* Content skeleton */}
        <div className="bg-white rounded-xl border border-zinc-100 p-6 space-y-4">
            <div className="h-5 w-48 bg-zinc-200 rounded" />
            <div className="space-y-2">
                <div className="h-3 w-full bg-zinc-100 rounded" />
                <div className="h-3 w-full bg-zinc-100 rounded" />
                <div className="h-3 w-3/4 bg-zinc-100 rounded" />
            </div>
        </div>
    </div>
);

export default AccountPage;
