import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const StatCard = ({ value, label }: { value: string | number; label: string }) => (
    <div className="bg-[#f0f5ff] rounded-xl p-4 flex flex-col justify-center items-center text-center hover:shadow-sm transition-all h-full">
        <div className="text-[24px] font-bold text-[#4338ca] leading-tight mb-2">{value}</div>
        <div className="text-[12px] font-medium text-[#6366f1]">{label}</div>
    </div>
);

const DonutChart = ({ value, label }: { value: string | number; label: string }) => {
    const size = 180;
    const strokeWidth = 10;
    const center = size / 2;
    const radius = center - strokeWidth;
    const circumference = 2 * Math.PI * radius;

    return (
        <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
            <svg width={size} height={size} className="transform -rotate-90">
                {/* Background Circle */}
                <circle
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="none"
                    stroke="#e0e7ff"
                    strokeWidth={strokeWidth}
                />
                {/* Foreground Circle - Animated */}
                <motion.circle
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="none"
                    stroke="#6366f1"
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeLinecap="round"
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.div
                    key={value}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-[26px] font-bold text-[#312e81] leading-none mb-1"
                >
                    {value}
                </motion.div>
                <div className="text-[11px] font-semibold text-[#6366f1]">{label}</div>
            </div>
        </div>
    );
};

const JobView = () => {
    const [timeFilter, setTimeFilter] = useState('today'); // 'today', 'month', 'year'

    // Data Configuration for Jobs
    const data = {
        today: {
            center: { value: "631", label: "Total Application" },
            cards: [
                { value: "75", label: "Total Jobs" },
                { value: "112", label: "Interview Scheduled" },
                { value: "63", label: "No.of Hired" },
                { value: "42", label: "No. of Rejected" }
            ]
        },
        month: {
            center: { value: "1,250", label: "Total Application" },
            cards: [
                { value: "180", label: "Total Jobs" },
                { value: "340", label: "Interview Scheduled" },
                { value: "120", label: "No.of Hired" },
                { value: "95", label: "No. of Rejected" }
            ]
        },
        year: {
            center: { value: "15,400", label: "Total Application" },
            cards: [
                { value: "2,400", label: "Total Jobs" },
                { value: "5,600", label: "Interview Scheduled" },
                { value: "1,800", label: "No.of Hired" },
                { value: "850", label: "No. of Rejected" }
            ]
        }
    };

    const currentData = (data as any)[timeFilter];

    return (
        <div className="flex flex-col h-full w-full overflow-y-auto xl:overflow-visible">
            {/* Header: Title | Filters */}
            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 xl:gap-0 mb-6 px-1 mt-2 border-b border-zinc-100 pb-3 shrink-0">

                {/* Left: Title */}
                <div className="text-[#312e81] text-[16px] font-bold w-full xl:w-[30%]">
                    Job Snapshot
                </div>

                {/* Center: Time Filters */}
                <div className="flex items-center gap-6 mr-10 overflow-x-auto w-full xl:w-auto no-scrollbar pb-1 xl:pb-0">
                    {['today', 'month', 'year'].map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setTimeFilter(filter)}
                            className={`text-[14px] font-semibold capitalize transition-colors relative whitespace-nowrap ${timeFilter === filter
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

                {/* Spacer to balance grid if needed, or keeping it empty as per design */}
                <div className="hidden xl:block w-[10%]"></div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col xl:flex-row gap-6 w-full items-center xl:min-h-0">
                {/* Left: Donut Chart */}
                <div className="w-full xl:w-[45%] flex items-center justify-center relative py-4 xl:py-0 shrink-0">
                    <DonutChart
                        value={currentData.center.value}
                        label={currentData.center.label}
                    />
                </div>

                {/* Right: Cards Grid */}
                <div className="w-full xl:flex-1 grid grid-cols-2 gap-4 pb-4 xl:pb-0">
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
