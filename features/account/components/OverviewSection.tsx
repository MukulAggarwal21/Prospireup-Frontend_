import React, { memo } from 'react';
import PersonCard from './PersonCard';

/**
 * OverviewSection — "Get To Know" about section + "Person Who Works Here" team section.
 */
interface OverviewSectionProps {
    profile: any;
}

const OverviewSection = memo(({ profile }: OverviewSectionProps) => {
    if (!profile) return null;

    return (
        <div
            id="panel-overview"
            role="tabpanel"
            aria-labelledby="tab-overview"
            className="space-y-6 animate-in fade-in duration-300"
        >
            {/* About Section */}
            <div className="bg-white rounded-xl border border-zinc-100 shadow-sm overflow-hidden">
                <div className="px-4 md:px-6 pt-4 md:pt-5 pb-1">
                    <h2 className="text-sm md:text-base font-bold text-zinc-800" style={{ fontFamily: 'Outfit, sans-serif' }}>
                        Get To Know {profile.name}
                    </h2>
                </div>
                <div className="px-4 md:px-6 pb-4 md:pb-6">
                    <div className="mt-3 bg-zinc-50 rounded-lg p-4 md:p-5 border border-zinc-100">
                        {profile.about.split('\n\n').map((paragraph: string, idx: number) => (
                            <p
                                key={idx}
                                className="text-[12px] md:text-[13px] leading-relaxed text-zinc-600 mb-3 last:mb-0"
                            >
                                {paragraph}
                            </p>
                        ))}
                    </div>
                </div>
            </div>

            {/* Team Section */}
            {profile.team && profile.team.length > 0 && (
                <div>
                    <h3 className="text-sm md:text-base font-bold text-[#2d3282] mb-4 px-1" style={{ fontFamily: 'Outfit, sans-serif' }}>
                        <span className="border-b-2 border-[#2d3282] pb-1">Person Who Works Here</span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {profile.team.map((person: any) => (
                            <PersonCard key={person.id} person={person} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
});

OverviewSection.displayName = 'OverviewSection';
export default OverviewSection;
