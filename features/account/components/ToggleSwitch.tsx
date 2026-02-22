import React, { memo } from 'react';

/**
 * ToggleSwitch — Reusable toggle component with loading state.
 *
 * Features:
 * - Accessible (role="switch", aria-checked, keyboard support)
 * - Loading spinner overlay while saving
 * - Smooth CSS transition animation
 */
interface ToggleSwitchProps {
    enabled: boolean;
    onToggle: () => void;
    saving?: boolean;
    id: string;
    label: string;
}

const ToggleSwitch = memo(({ enabled, onToggle, saving = false, id, label }: ToggleSwitchProps) => {
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (!saving) onToggle();
        }
    };

    return (
        <button
            id={id}
            type="button"
            role="switch"
            
            aria-checked={enabled}
            aria-label={label}
            tabIndex={0}
            onClick={() => !saving && onToggle()}
            onKeyDown={handleKeyDown}
            className={`
        relative inline-flex h-[26px] w-[50px] shrink-0 cursor-pointer rounded-full
        border-2 border-transparent transition-colors duration-200 ease-in-out
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2
        ${saving ? 'opacity-70 cursor-wait' : ''}
        ${enabled ? 'bg-[#2d3282]' : 'bg-zinc-300'}
      `}
            disabled={saving}
        >
            <span className="sr-only">{label}</span>
            <span
                className={`
          pointer-events-none inline-flex h-[22px] w-[22px] items-center justify-center
          transform rounded-full bg-white shadow-lg ring-0
          transition-transform duration-200 ease-in-out
          ${enabled ? 'translate-x-[24px]' : 'translate-x-0'}
        `}
            >
                {saving && (
                    <svg
                        className="h-3 w-3 animate-spin text-blue-600"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                    >
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                )}
            </span>
        </button>
    );
});

ToggleSwitch.displayName = 'ToggleSwitch';
export default ToggleSwitch;
