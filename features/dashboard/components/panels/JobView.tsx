import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ── Inner stat card ───────────────────────────────────────────────────────────
const StatCard = ({ value, label }: { value: string | number; label: string }) => (
    <div className="bg-[#f0f5ff] rounded-xl p-3 sm:p-4 flex flex-col justify-center items-center text-center hover:shadow-sm transition-all h-full min-h-[72px]">
        <div className="text-[16px] sm:text-[24px] font-bold text-[#4338ca] leading-tight mb-1">{value}</div>
        <div className="text-[11px] sm:text-[12px] font-medium text-[#6366f1] leading-snug">{label}</div>
    </div>
);

// ── Responsive donut chart ────────────────────────────────────────────────────
const DonutChart = ({ value, label }: { value: string | number; label: string }) => {
    const size = 180;
    const strokeWidth = 10;
    const center = size / 2;
    const radius = center - strokeWidth;
    const circumference = 2 * Math.PI * radius;

    return (
        <div className="relative flex items-center justify-center w-[140px] h-[140px] sm:w-[160px] sm:h-[160px] md:w-[180px] md:h-[180px]">
            <svg
                viewBox={`0 0 ${size} ${size}`}
                className="absolute inset-0 w-full h-full transform -rotate-90"
            >
                {/* Track */}
                <circle
                    cx={center} cy={center} r={radius}
                    fill="none" stroke="#e0e7ff" strokeWidth={strokeWidth}
                />
                {/* Progress */}
                <motion.circle
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                    cx={center} cy={center} r={radius}
                    fill="none" stroke="#6366f1"
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeLinecap="round"
                />
            </svg>
            {/* Centre label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.div
                    key={String(value)}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-[18px] sm:text-[26px] font-bold text-[#312e81] leading-none mb-1"
                >
                    {value}
                </motion.div>
                <div className="text-[10px] sm:text-[11px] font-semibold text-[#6366f1] text-center px-2">{label}</div>
            </div>
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────────────────

const JobView = () => {
    const [timeFilter, setTimeFilter] = useState('today');

    const data = {
        today: {
            center: { value: '631',   label: 'Total Application' },
            cards: [
                { value: '75',  label: 'Total Jobs' },
                { value: '112', label: 'Interview Scheduled' },
                { value: '63',  label: 'No.of Hired' },
                { value: '42',  label: 'No. of Rejected' },
            ],
        },
        month: {
            center: { value: '1,250', label: 'Total Application' },
            cards: [
                { value: '180', label: 'Total Jobs' },
                { value: '340', label: 'Interview Scheduled' },
                { value: '120', label: 'No.of Hired' },
                { value: '95',  label: 'No. of Rejected' },
            ],
        },
        year: {
            center: { value: '15,400', label: 'Total Application' },
            cards: [
                { value: '2,400', label: 'Total Jobs' },
                { value: '5,600', label: 'Interview Scheduled' },
                { value: '1,800', label: 'No.of Hired' },
                { value: '850',   label: 'No. of Rejected' },
            ],
        },
    };

    const currentData = (data as any)[timeFilter];

    return (
        <div className="flex flex-col h-full w-full overflow-y-auto xl:overflow-visible">

            {/* ── Header bar ────────────────────────────────────────────── */}
            <div className="shrink-0 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-zinc-100 pb-3 mb-4 mt-2 px-1">

                {/* Title */}
                <span className="text-[#312e81] text-[15px] font-bold mr-auto">Job Snapshot</span>

                {/* Time filter pills */}
                <div className="flex items-center gap-4 overflow-x-auto no-scrollbar">
                    {['today', 'month', 'year'].map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setTimeFilter(filter)}
                            className={`text-[13px] font-semibold capitalize transition-colors relative whitespace-nowrap ${
                                timeFilter === filter
                                    ? 'text-[#4338ca]'
                                    : 'text-zinc-400 hover:text-zinc-600'
                            }`}
                        >
                            {filter}
                            {timeFilter === filter && (
                                <motion.div
                                    layoutId="job-filter-underline"
                                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#4338ca] rounded-full"
                                />
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* ── Main content ──────────────────────────────────────────── */}
            <div className="flex-1 flex flex-col xl:flex-row gap-4 xl:gap-6 w-full items-center min-h-0">

                {/* Donut chart */}
                <div className="flex items-center justify-center shrink-0 py-2 xl:py-0 xl:w-[40%]">
                    <DonutChart
                        value={currentData.center.value}
                        label={currentData.center.label}
                    />
                </div>

                {/* 2×2 stat cards */}
                <div className="w-full xl:flex-1 grid grid-cols-2 gap-3 sm:gap-4 pb-3 xl:pb-0">
                    <AnimatePresence mode="wait">
                        {currentData.cards.map((card: any, index: number) => (
                            <motion.div
                                key={`${timeFilter}-${index}`}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ delay: index * 0.05, duration: 0.2 }}
                                className="h-full"
                            >
                                <StatCard value={card.value} label={card.label} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default JobView;
