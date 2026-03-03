/**
 * FormField — Reusable labeled text / textarea input
 *
 * Features:
 * - Character counter
 * - Inline error message
 * - Required asterisk
 * - Proper ARIA attributes
 * - Consistent styling matching the design system
 */

'use client';

import React, { memo, useId } from 'react';
import type { FieldError } from 'react-hook-form';

interface FormFieldProps {
    label: string;
    placeholder?: string;
    value: string;
    onChange: (value: string) => void;
    onBlur?: () => void;
    error?: FieldError;
    maxLength?: number;
    required?: boolean;
    multiline?: boolean;
    rows?: number;
    disabled?: boolean;
    className?: string;
    /** Optional character counter — shows "X / maxLength" */
    showCounter?: boolean;
    /** Stable ID to avoid useId() hydration mismatches. Falls back to useId(). */
    id?: string;
}

const FormField = memo(({
    label,
    placeholder = '',
    value,
    onChange,
    onBlur,
    error,
    maxLength,
    required = false,
    multiline = false,
    rows = 3,
    disabled = false,
    className = '',
    showCounter = false,
    id: externalId,
}: FormFieldProps) => {
    const autoId = useId();
    const fieldId = externalId ?? autoId;
    const errorId = `${fieldId}-error`;
    const hasError = Boolean(error);

    const baseInputClasses = [
        'w-full px-4 py-3 text-[13px] text-zinc-800 bg-white',
        'border rounded-lg outline-none transition-all duration-200',
        'placeholder:text-zinc-400',
        hasError
            ? 'border-red-400 focus:ring-2 focus:ring-red-200 focus:border-red-400'
            : 'border-zinc-200 focus:ring-2 focus:ring-[#2d3282]/10 focus:border-[#2d3282]',
        disabled ? 'opacity-60 cursor-not-allowed bg-zinc-50' : '',
        className,
    ].join(' ');

    const sharedProps = {
        id: fieldId,
        value,
        onChange: (
            e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
        ) => onChange(e.target.value),
        onBlur,
        placeholder,
        disabled,
        maxLength,
        'aria-invalid': hasError ? ('true' as const) : ('false' as const),
        'aria-describedby': hasError ? errorId : undefined,
        'aria-required': required ? ('true' as const) : ('false' as const),
        className: baseInputClasses,
    };

    return (
        <div className="flex flex-col gap-1.5">
            {/* Label row */}
            <div className="flex items-center justify-between">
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

                {showCounter && maxLength && (
                    <span
                        className={`text-[11px] tabular-nums ${
                            value.length > maxLength * 0.9
                                ? 'text-red-500'
                                : 'text-zinc-400'
                        }`}
                        aria-live="polite"
                    >
                        {value.length} / {maxLength}
                    </span>
                )}
            </div>

            {/* Input */}
            {multiline ? (
                <textarea {...sharedProps} rows={rows} />
            ) : (
                <input type="text" {...sharedProps} />
            )}

            {/* Error message */}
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

FormField.displayName = 'FormField';

export default FormField;
