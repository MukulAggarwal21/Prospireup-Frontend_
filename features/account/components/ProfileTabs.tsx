import React, { memo } from 'react';

/**
 * ProfileTabs — Tab navigation (Overview, Security, Notifications) + Edit button.
 *
 * Mobile: Tabs use smaller text/padding, Edit button shrinks.
 */
const TABS = [
    { key: 'overview', label: 'Overview' },
    { key: 'security', label: 'Security' },
    { key: 'notifications', label: 'Notifications' },
];

interface ProfileTabsProps {
    activeTab: string;
    onTabChange: (key: string) => void;
    onEditClick: () => void;
}

const ProfileTabs = memo(({ activeTab, onTabChange, onEditClick }: ProfileTabsProps) => {
    return (
        <div className="flex items-center justify-between px-3 md:px-6 border-b border-zinc-100 mt-2">
            {/* Tab Buttons */}
            <div className="flex items-center gap-0">
                {TABS.map((tab) => {
                    const isActive = activeTab === tab.key;
                    return (
                        <button
                            key={tab.key}
                            id={`tab-${tab.key}`}
                            role="tab"
                            aria-selected={isActive}
                            aria-controls={`panel-${tab.key}`}
                            onClick={() => onTabChange(tab.key)}
                            className={`
                                relative px-3 md:px-5 py-3 text-xs md:text-sm font-medium transition-colors duration-200
                                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2
                                ${isActive
                                    ? 'text-[#2d3282]'
                                    : 'text-zinc-400 hover:text-zinc-700'
                                }
                            `}
                        >
                            {tab.label}
                            {/* Active underline */}
                            {isActive && (
                                <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#2d3282] rounded-t-full" />
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Edit Button — desktop only (mobile edit is in ProfileHeader social row) */}
            {activeTab === 'overview' && (
                <button
                    id="edit-profile-btn"
                    onClick={onEditClick}
                    className="hidden md:block px-7 sm:mb-2 py-2.5 bg-[#2d3282] text-white text-sm font-semibold rounded-lg hover:bg-[#222770] active:scale-[0.97] transition-all duration-200 shadow-sm hover:shadow-md"
                >
                    Edit
                </button>
            )}
        </div>
    );
});

ProfileTabs.displayName = 'ProfileTabs';
export default ProfileTabs;

