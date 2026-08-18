/**
 * FormTimePicker — Modern analog clock time picker
 *
 * A Material-inspired clock dial popover with:
 * - Circular analog clock face for hour / minute selection
 * - Auto-transition from hour → minute mode after picking an hour
 * - Digital display header (click hours/minutes to switch mode)
 * - AM / PM pill toggle
 * - Pointer (click + drag) interaction on the clock face
 * - Small tick dots for every minute in minute mode
 * - Click-outside to dismiss
 * - Keyboard accessible
 * - Full ARIA support
 * - Format: HH:MM AM/PM
 */

'use client';

import React, { memo, useCallback, useEffect, useId, useRef, useState } from 'react';
import type { FieldError } from 'react-hook-form';
import { Clock } from 'lucide-react';

/* ────────────── Types ────────────── */

interface FormTimePickerProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    onBlur?: () => void;
    error?: FieldError;
    required?: boolean;
    disabled?: boolean;
    /** Stable ID to avoid useId() hydration mismatches. Falls back to useId(). */
    id?: string;
}

type Mode = 'hour' | 'minute';

/* ────────────── Constants ────────────── */

/** Clock face canvas size (square) */
const SIZE = 228;
const CX = SIZE / 2;
const CY = SIZE / 2;
const NUM_R = 84;
const HAND_R = 84;
const TIP_R = 19;

const HOUR_NUMS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as const;
const MIN_LABELS = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55] as const;

/* ────────────── Helpers ────────────── */

const parseTime = (str: string) => {
    const m = str.match(/^(\d{2}):(\d{2})\s(AM|PM)$/);
    if (!m) return { hour: 9, minute: 30, period: 'AM' as 'AM' | 'PM' };
    return { hour: +m[1], minute: +m[2], period: m[3] as 'AM' | 'PM' };
};

const pad = (n: number) => String(n).padStart(2, '0');

const toRad = (deg: number) => (deg * Math.PI) / 180;

/** Position on the circle at `step/total` of a full revolution (12-o'clock = 0) */
const polarXY = (step: number, total: number, r: number) => {
    const angle = (step / total) * 360 - 90;
    return {
        x: CX + r * Math.cos(toRad(angle)),
        y: CY + r * Math.sin(toRad(angle)),
    };
};

/* ────────────── Component ────────────── */

const FormTimePicker = memo(({
    label,
    value,
    onChange,
    onBlur,
    error,
    required = false,
    disabled = false,
    id: externalId,
}: FormTimePickerProps) => {
    const autoId = useId();
    const fieldId = externalId ?? autoId;
    const errorId = `${fieldId}-error`;
    const hasError = Boolean(error);

    const [isOpen, setIsOpen] = useState(false);
    const [mode, setMode] = useState<Mode>('hour');
    const containerRef = useRef<HTMLDivElement>(null);
    const dragging = useRef(false);

    const { hour, minute, period } = parseTime(value);

    const emit = useCallback(
        (h: number, m: number, p: string) => onChange(`${pad(h)}:${pad(m)} ${p}`),
        [onChange],
    );

    /* Close on outside click */
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setIsOpen(false);
                setMode('hour');
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    /* ── Pointer interaction on clock face ── */

    const resolve = useCallback(
        (clientX: number, clientY: number, rect: DOMRect) => {
            const dx = clientX - rect.left - CX;
            const dy = clientY - rect.top - CY;
            let angle = Math.atan2(dx, -dy) * (180 / Math.PI);
            if (angle < 0) angle += 360;

            if (mode === 'hour') {
                let h = Math.round(angle / 30);
                if (h === 0) h = 12;
                emit(h, minute, period);
                setTimeout(() => setMode('minute'), 280);
            } else {
                let m = Math.round(angle / 6);
                if (m === 60) m = 0;
                emit(hour, m, period);
            }
        },
        [mode, hour, minute, period, emit],
    );

    const onPtrDown = useCallback(
        (e: React.PointerEvent<SVGSVGElement>) => {
            dragging.current = true;
            (e.target as Element).setPointerCapture?.(e.pointerId);
            resolve(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect());
        },
        [resolve],
    );
    const onPtrMove = useCallback(
        (e: React.PointerEvent<SVGSVGElement>) => {
            if (!dragging.current) return;
            resolve(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect());
        },
        [resolve],
    );
    const onPtrUp = useCallback(() => {
        dragging.current = false;
    }, []);

    /* ── Hand position (computed directly — no inline styles needed) ── */
    const step = mode === 'hour' ? hour % 12 : minute;
    const total = mode === 'hour' ? 12 : 60;
    const { x: hx, y: hy } = polarXY(step, total, HAND_R);

    return (
        <div className="flex flex-col gap-1.5" ref={containerRef}>
            {/* Label */}
            <label htmlFor={fieldId} className="text-[13px] font-semibold text-zinc-900">
                {label}
                {required && <span className="text-red-500 ml-0.5" aria-hidden="true">*</span>}
            </label>

            {/* Trigger */}
            <div className="relative">
                <button
                    type="button"
                    id={fieldId}
                    onClick={() => {
                        if (!disabled) {
                            setIsOpen((p) => !p);
                            setMode('hour');
                        }
                    }}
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
                    <Clock size={15} className="text-zinc-400 shrink-0 ml-2" />
                </button>

                {/* ──── Popover ──── */}
                {isOpen && (
                    <div
                        className="absolute z-50 mt-1.5 left-0 bg-white rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.14)] border border-zinc-100 p-5 flex flex-col items-center gap-4"
                        role="dialog"
                        aria-label="Time picker"
                    >
                        {/* ── Digital header ── */}
                        <div className="flex items-center gap-1">
                            <button
                                type="button"
                                onClick={() => setMode('hour')}
                                className={[
                                    'text-[30px] font-bold tabular-nums leading-none px-3 py-2 rounded-xl',
                                    'transition-all duration-200',
                                    mode === 'hour'
                                        ? 'bg-[#2d3282] text-white shadow-md shadow-[#2d3282]/25'
                                        : 'text-zinc-300 hover:bg-zinc-100',
                                ].join(' ')}
                                aria-label="Select hour"
                            >
                                {pad(hour)}
                            </button>

                            <span className="text-[30px] font-bold text-zinc-200 leading-none select-none">
                                :
                            </span>

                            <button
                                type="button"
                                onClick={() => setMode('minute')}
                                className={[
                                    'text-[30px] font-bold tabular-nums leading-none px-3 py-2 rounded-xl',
                                    'transition-all duration-200',
                                    mode === 'minute'
                                        ? 'bg-[#2d3282] text-white shadow-md shadow-[#2d3282]/25'
                                        : 'text-zinc-300 hover:bg-zinc-100',
                                ].join(' ')}
                                aria-label="Select minute"
                            >
                                {pad(minute)}
                            </button>

                            {/* AM / PM */}
                            <div className="flex flex-col gap-1 ml-3">
                                {(['AM', 'PM'] as const).map((p) => (
                                    <button
                                        key={p}
                                        type="button"
                                        onClick={() => emit(hour, minute, p)}
                                        aria-label={`${p}${period === p ? ' selected' : ''}`}
                                        className={[
                                            'text-[10px] font-bold leading-none px-2.5 py-1.5 rounded-md',
                                            'transition-all duration-200 border',
                                            period === p
                                                ? 'bg-[#2d3282] text-white border-[#2d3282] shadow-sm shadow-[#2d3282]/20'
                                                : 'text-zinc-400 border-zinc-200 hover:bg-zinc-50 hover:border-zinc-300',
                                        ].join(' ')}
                                    >
                                        {p}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* ── Clock face ── */}
                        <div className="relative">
                            <svg
                                width={SIZE}
                                height={SIZE}
                                viewBox={`0 0 ${SIZE} ${SIZE}`}
                                className="select-none touch-none cursor-pointer"
                                onPointerDown={onPtrDown}
                                onPointerMove={onPtrMove}
                                onPointerUp={onPtrUp}
                                role="img"
                                aria-label={mode === 'hour' ? 'Clock face — select hour' : 'Clock face — select minute'}
                            >
                                {/* Background disc */}
                                <circle cx={CX} cy={CY} r={CX - 2} fill="#f4f4f5" />

                                {/* Hand arm */}
                                <line
                                    x1={CX}
                                    y1={CY}
                                    x2={hx}
                                    y2={hy}
                                    stroke="#2d3282"
                                    strokeWidth={2}
                                    strokeLinecap="round"
                                />
                                {/* Tip circle */}
                                <circle cx={hx} cy={hy} r={TIP_R} fill="#2d3282" />

                                {/* Center dot */}
                                <circle cx={CX} cy={CY} r={4.5} fill="#2d3282" />

                                {/* ── Minute tick dots (only in minute mode) ── */}
                                {mode === 'minute' &&
                                    Array.from({ length: 60 }, (_, i) => {
                                        if (i % 5 === 0) return null;
                                        const { x, y } = polarXY(i, 60, NUM_R);
                                        return (
                                            <circle
                                                key={i}
                                                cx={x}
                                                cy={y}
                                                r={1.5}
                                                fill="#a1a1aa"
                                                className="pointer-events-none"
                                            />
                                        );
                                    })}

                                {/* ── Numbers ── */}
                                {mode === 'hour'
                                    ? HOUR_NUMS.map((h, i) => {
                                          const { x, y } = polarXY(i, 12, NUM_R);
                                          const isSelected = h === hour;
                                          return (
                                              <text
                                                  key={h}
                                                  x={x}
                                                  y={y}
                                                  textAnchor="middle"
                                                  dominantBaseline="central"
                                                  fill={isSelected ? '#ffffff' : '#3f3f46'}
                                                  className="text-[14px] font-semibold pointer-events-none select-none"
                                              >
                                                  {h}
                                              </text>
                                          );
                                      })
                                    : MIN_LABELS.map((m, i) => {
                                          const { x, y } = polarXY(i, 12, NUM_R);
                                          const isSelected = m === minute;
                                          return (
                                              <text
                                                  key={m}
                                                  x={x}
                                                  y={y}
                                                  textAnchor="middle"
                                                  dominantBaseline="central"
                                                  fill={isSelected ? '#ffffff' : '#3f3f46'}
                                                  className="text-[13px] font-semibold pointer-events-none select-none"
                                              >
                                                  {pad(m)}
                                              </text>
                                          );
                                      })}
                            </svg>

                            {/* Mode indicator pill */}
                            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-[10px] font-medium text-zinc-400 bg-white px-2 py-0.5 rounded-full border border-zinc-100 shadow-sm select-none pointer-events-none">
                                {mode === 'hour' ? 'Select hour' : 'Select minute'}
                            </div>
                        </div>

                        {/* ── Footer ── */}
                        <div className="flex items-center justify-end w-full gap-2 pt-1">
                            <button
                                type="button"
                                onClick={() => {
                                    setIsOpen(false);
                                    setMode('hour');
                                }}
                                className="text-[12px] font-medium text-zinc-400 hover:text-zinc-600 px-3 py-1.5 rounded-lg transition-colors duration-150"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setIsOpen(false);
                                    setMode('hour');
                                    onBlur?.();
                                }}
                                className="text-[12px] font-semibold text-white bg-[#2d3282] hover:bg-[#232870] px-5 py-1.5 rounded-lg transition-colors duration-150 shadow-sm shadow-[#2d3282]/20"
                            >
                                OK
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Error */}
            {hasError && (
                <p id={errorId} className="text-[11px] text-red-500 mt-0.5" role="alert">
                    {error?.message}
                </p>
            )}
        </div>
    );
});

FormTimePicker.displayName = 'FormTimePicker';

export default FormTimePicker;
