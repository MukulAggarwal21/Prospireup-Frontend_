/**
 * FormDatePicker — Professional date picker with calendar popover
 *
 * Uses react-day-picker (already in the project) for the calendar UI.
 * Displays date in DD-MM-YYYY format matching the design.
 *
 * Features:
 * - Calendar icon trigger
 * - Click-outside to close
 * - Keyboard accessible
 * - Proper ARIA attributes
 * - Inline error display
 */

'use client';

import React, { memo, useCallback, useEffect, useId, useRef, useState } from 'react';
import { DayPicker } from 'react-day-picker';
import type { FieldError } from 'react-hook-form';
import { Calendar } from 'lucide-react';

interface FormDatePickerProps {
    label: string;
    value: string; // DD-MM-YYYY
    onChange: (value: string) => void;
    onBlur?: () => void;
    error?: FieldError;
    required?: boolean;
    disabled?: boolean;
    /** Stable ID to avoid useId() hydration mismatches. Falls back to useId(). */
    id?: string;
}

/** Parse DD-MM-YYYY to Date object */
const parseDate = (str: string): Date | undefined => {
    const parts = str.split('-');
    if (parts.length !== 3) return undefined;
    const [day, month, year] = parts.map(Number);
    if (!day || !month || !year) return undefined;
    return new Date(year, month - 1, day);
};

/** Format Date to DD-MM-YYYY */
const formatDate = (date: Date): string => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
};

const FormDatePicker = memo(({
    label,
    value,
    onChange,
    onBlur,
    error,
    required = false,
    disabled = false,
    id: externalId,
}: FormDatePickerProps) => {
    const autoId = useId();
    const fieldId = externalId ?? autoId;
    const errorId = `${fieldId}-error`;
    const hasError = Boolean(error);

    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const selected = parseDate(value);

    /* Close on click outside */
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const handleSelect = useCallback(
        (day: Date | undefined) => {
            if (day) {
                onChange(formatDate(day));
                setIsOpen(false);
                onBlur?.();
            }
        },
        [onChange, onBlur]
    );

    return (
        <div className={`flex flex-col gap-1.5 ${isOpen ? 'relative z-50' : ''}`} ref={containerRef}>
            {/* Label */}
            <label
                htmlFor={fieldId}
                className="text-[13px] font-semibold text-zinc-900"
            >
                {label}
                {required && (
                    <span className="text-red-500 ml-0.5" aria-hidden="true">
                        *
                    </span>
                )}
            </label>

            {/* Input trigger */}
            <div className="relative">
                <button
                    type="button"
                    id={fieldId}
                    onClick={() => !disabled && setIsOpen((prev) => !prev)}
                    aria-describedby={hasError ? errorId : undefined}
                    disabled={disabled}
                    className={[
                        'w-full flex items-center justify-between px-4 py-3 text-[13px]',
                        'border rounded-lg outline-none transition-all duration-200 bg-white text-left',
                        hasError
                            ? 'border-red-400 focus:ring-2 focus:ring-red-200 focus:border-red-400'
                            : 'border-zinc-200 focus:ring-2 focus:ring-[#2d3282]/10 focus:border-[#2d3282]',
                        disabled ? 'opacity-60 cursor-not-allowed bg-zinc-50' : 'cursor-pointer',
                    ].join(' ')}
                >
                    <span className="text-zinc-700 tabular-nums">{value}</span>
                    <Calendar size={15} className="text-zinc-400 shrink-0 ml-2" />
                </button>

                {/* Calendar popover */}
                {isOpen && (
                    <div className="absolute z-50 mt-1 bg-white border border-zinc-200 rounded-xl shadow-xl p-3">
                        <DayPicker
                            mode="single"
                            selected={selected}
                            onSelect={handleSelect}
                            defaultMonth={selected}
                            classNames={{
                                root: 'text-[12px]',
                                month_caption: 'text-[13px] font-semibold text-zinc-800 mb-2',
                                button_previous: 'text-zinc-400 hover:text-zinc-700 transition-colors p-1',
                                button_next: 'text-zinc-400 hover:text-zinc-700 transition-colors p-1',
                                weekday: 'text-[11px] font-medium text-zinc-400 w-8 text-center',
                                day: 'w-8 h-8 text-center rounded-md text-[12px] hover:bg-zinc-100 transition-colors cursor-pointer',
                                selected: 'bg-[#2d3282] text-white hover:bg-[#2d3282] rounded-md',
                                today: 'font-bold text-[#2d3282]',
                            }}
                        />
                    </div>
                )}
            </div>

            {/* Error */}
            {hasError && (
                <p
                    id={errorId}
                    className="text-[11px] text-red-500 mt-0.5"
                    role="alert"
                >
                    {error?.message}
                </p>
            )}
        </div>
    );
});

FormDatePicker.displayName = 'FormDatePicker';

export default FormDatePicker;
