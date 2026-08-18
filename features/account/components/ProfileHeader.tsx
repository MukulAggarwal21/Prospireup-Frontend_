import React, { memo } from 'react';

/**
 * ProfileHeader — Company cover image, logo, name, tagline, badges, social links.
 *
 * Mobile: Logo + info stack vertically, centered.
 * Desktop: Logo overlaps cover on the left, info beside it.
 */
import { ProfileData } from '../types/profile.types';

interface ProfileHeaderProps {
    profile: ProfileData | null;
    onEditClick: () => void;
}

const ProfileHeader = memo(({ profile, onEditClick }: ProfileHeaderProps) => {
    if (!profile) return null;

    return (
        <div className="profile-header">
            {/* Cover Image */}
            <div className="relative w-full h-[140px] md:h-[200px] rounded-t-xl overflow-hidden">
                <img
                    src={profile.coverImage}
                    alt="Company cover"
                    className="w-full h-full object-cover"
                    loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>

            {/* ── Mobile Layout: Stacked ── */}
            <div className="md:hidden relative px-4 pb-4">
                {/* Logo — centered, overlapping cover */}
                <div className="flex justify-start -mt-12 mb-3">
                    <div className="w-[90px] h-[90px] rounded-2xl bg-gradient-to-br from-[#2d3282] to-[#1a1f5e] flex items-center justify-center shadow-xl border-4 border-white">
                        <span className="text-white font-bold text-xl tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
                            Deall<span className="text-yellow-300">!</span>
                        </span>
                    </div>
                </div>

                {/* Name + Badge */}
                <div className="flex items-center gap-2">
                    <h1 className="text-lg font-bold text-[#2d3282]" style={{ fontFamily: 'Outfit, sans-serif' }}>
                        {profile.name}
                    </h1>
                    {profile.verified && (
                        <VerifiedBadge />
                    )}
                </div>

                {/* Tagline */}
                <p className="text-xs text-zinc-500 mt-0.5">{profile.tagline}</p>

                {/* Info Badges */}
                <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                    <InfoBadge icon={<BuildingIcon />} text={profile.type} />
                    <InfoBadge text={profile.location} />
                    <InfoBadge text={profile.size} />
                    <InfoBadge text={profile.workMode} />
                </div>

                {/* Social Icons + Edit */}
                <div className="flex items-center gap-2 mt-3">
                    {profile.socialLinks?.website && (
                        <SocialButton href={profile.socialLinks.website} icon={<GlobeIcon />} label="Website" />
                    )}
                    {profile.socialLinks?.email && (
                        <SocialButton href={`mailto:${profile.socialLinks.email}`} icon={<EmailIcon />} label="Email" />
                    )}
                    {profile.socialLinks?.linkedin && (
                        <SocialButton href={profile.socialLinks.linkedin} icon={<LinkedInIcon />} label="LinkedIn" />
                    )}
                    {/* Edit button — mobile only */}
                    <button
                        id="edit-profile-btn-mobile"
                        onClick={onEditClick}
                        className="w-9 h-9 flex items-center justify-center rounded-lg border border-zinc-200 text-[#2d3282] hover:bg-[#2d3282] hover:text-white transition-all duration-200 hover:shadow-md"
                        aria-label="Edit profile"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* ── Desktop Layout: Side by side ── */}
            <div className="hidden md:block relative px-6 pb-4">
                {/* Logo — offset upward to overlap cover */}
                <div className="absolute -top-16 left-6">
                    <div className="w-[120px] h-[120px] rounded-2xl bg-gradient-to-br from-[#2d3282] to-[#1a1f5e] flex items-center justify-center shadow-xl border-4 border-white">
                        <span className="text-white font-bold text-2xl tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
                            Deall<span className="text-yellow-300">!</span>
                        </span>
                    </div>
                </div>

                {/* Company Info */}
                <div className="ml-[150px] pt-3 flex items-start justify-between">
                    <div>
                        {/* Name + Badge */}
                        <div className="flex items-center gap-2">
                            <h1 className="text-xl font-bold text-[#2d3282]" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                {profile.name}
                            </h1>
                            {profile.verified && (
                                <VerifiedBadge />
                            )}
                        </div>

                        {/* Tagline */}
                        <p className="text-sm text-zinc-500 mt-0.5">{profile.tagline}</p>

                        {/* Info Badges */}
                        <div className="flex flex-wrap items-center gap-2 mt-3">
                            <InfoBadge icon={<BuildingIcon />} text={profile.type} />
                            <InfoBadge text={profile.location} />
                            <InfoBadge text={profile.size} />
                            <InfoBadge text={profile.workMode} />
                        </div>
                    </div>

                    {/* Social Icons */}
                    <div className="flex items-center gap-2 pt-1">
                        {profile.socialLinks?.website && (
                            <SocialButton href={profile.socialLinks.website} icon={<GlobeIcon />} label="Website" />
                        )}
                        {profile.socialLinks?.email && (
                            <SocialButton href={`mailto:${profile.socialLinks.email}`} icon={<EmailIcon />} label="Email" />
                        )}
                        {profile.socialLinks?.linkedin && (
                            <SocialButton href={profile.socialLinks.linkedin} icon={<LinkedInIcon />} label="LinkedIn" />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
});

/* ─── Sub-components ─────────────────────────────────── */

const VerifiedBadge = () => (
    <span className="flex items-center justify-center w-5 h-5" title="Verified">
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-blue-600" fill="currentColor">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    </span>
);

interface InfoBadgeProps {
    icon?: React.ReactNode;
    text?: string;
}

const InfoBadge = ({ icon, text }: InfoBadgeProps) => {
    if (!text) return null;
    return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] md:text-xs font-medium text-zinc-600 bg-zinc-50 border border-zinc-200 rounded-md">
            {icon}
            {text}
        </span>
    );
};

interface SocialButtonProps {
    href: string;
    icon: React.ReactNode;
    label: string;
}

const SocialButton = ({ href, icon, label }: SocialButtonProps) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="w-9 h-9 flex items-center justify-center rounded-lg border border-zinc-200 text-[#2d3282] hover:bg-[#2d3282] hover:text-white transition-all duration-200 hover:shadow-md"
    >
        {icon}
    </a>
);

/* ─── Icons ──────────────────────────────────────────── */

const BuildingIcon = () => (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
);

const GlobeIcon = () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
    </svg>
);

const EmailIcon = () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const LinkedInIcon = () => (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
);

ProfileHeader.displayName = 'ProfileHeader';
export default ProfileHeader;
