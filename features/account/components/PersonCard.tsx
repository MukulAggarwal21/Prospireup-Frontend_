import React, { memo } from 'react';

/**
 * PersonCard — Employee/team member card.
 */
import { TeamMember } from '../types/profile.types';

interface PersonCardProps {
    person: TeamMember;
}

const PersonCard = memo(({ person }: PersonCardProps) => (
    <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-zinc-100 shadow-sm hover:shadow-md transition-shadow duration-200">
        <div className="flex flex-col items-center">
            <img
                src={person.avatar}
                alt={person.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-zinc-100"
                loading="lazy"
            />
            <span className="text-xs font-semibold text-zinc-500 mt-1.5">{person.role}</span>
        </div>
        <div className="flex flex-col gap-1">
            <h4 className="text-sm font-bold text-zinc-800">{person.name}</h4>
            <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                <svg className="w-3.5 h-3.5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {person.email}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                <svg className="w-3.5 h-3.5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {person.phone}
            </div>
        </div>
    </div>
));

PersonCard.displayName = 'PersonCard';
export default PersonCard;
