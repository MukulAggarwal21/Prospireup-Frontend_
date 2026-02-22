import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const StatCard = ({ value, label }: { value: string | number; label: string }) => (
    <div className="bg-[#f0f5ff]  rounded-xl p-4 flex flex-col justify-center items-center text-center hover:shadow-sm transition-all h-full">
        <div className="text-[20px] font-bold text-[#4338ca] leading-tight mb-2">{value}</div>
        <div className="text-[12px]  font-medium text-[#6366f1]">{label}</div>
    </div>
);

// const StatCard = ({ value, label }) => (
//     <div className="bg-[#f0f5ff] rounded-xl p-4 flex flex-col justify-center items-center text-center hover:shadow-sm transition-all h-full">

//         {/* Fixed-height value container */}
//         <div className="h-[44px] flex items-center justify-center mb-2">
//             <div className="text-[20px] font-bold text-[#4338ca] leading-tight">
//                 {value}
//             </div>
//         </div>

//         <div className="text-[12px] font-medium text-[#6366f1]">
//             {label}
//         </div>
//     </div>
// );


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
                    className="text-[22px] font-bold text-[#312e81] leading-none mb-1"
                >
                    {value}
                </motion.div>
                <div className="text-[11px] font-semibold text-[#6366f1]">{label}</div>
            </div>
        </div>
    );
};

const FreelanceView = () => {
    const [mode, setMode] = useState('count');
    const [timeFilter, setTimeFilter] = useState('today');

    const toggleMode = () => {
        setMode(prev => prev === 'count' ? 'amount' : 'count');
    };

    // Data Configuration with Time Filters
    const db = {
        amount: {
            today: {
                center: { value: "₹63,121", label: "Total Expenditure" },
                cards: [
                    { value: "₹7,525", label: "Total Contract Amount" },
                    { value: "₹11,112", label: "Total Paid Amount" },
                    { value: "₹1,163", label: "Total Payment Due" },
                    { value: "₹1,463", label: "Total Pending Approval" }
                ]
            },
            month: { // Dummy data relative to month
                center: { value: "₹1,42,500", label: "Total Expenditure" },
                cards: [
                    { value: "₹45,200", label: "Total Contract Amount" },
                    { value: "₹68,100", label: "Total Paid Amount" },
                    { value: "₹12,400", label: "Total Payment Due" },
                    { value: "₹16,800", label: "Total Pending Approval" }
                ]
            },
            year: { // Dummy data relative to year
                center: { value: "₹12,50,000", label: "Total Expenditure" },
                cards: [
                    { value: "₹8,50,000", label: "Total Contract Amount" },
                    { value: "₹3,40,000", label: "Total Paid Amount" },
                    { value: "₹40,000", label: "Total Payment Due" },
                    { value: "₹20,000", label: "Total Pending Approval" }
                ]
            }
        },
        count: {
            today: {
                center: { value: "631", label: "Total Projects" },
                cards: [
                    { value: "75", label: "Total Contract Works" },
                    { value: "112", label: "Total Paid Works" },
                    { value: "63", label: "Due Payments Works" },
                    { value: "42", label: "Due Approvals Works" }
                ]
            },
            month: {
                center: { value: "1,240", label: "Total Projects" },
                cards: [
                    { value: "450", label: "Total Contract Works" },
                    { value: "620", label: "Total Paid Works" },
                    { value: "120", label: "Due Payments Works" },
                    { value: "50", label: "Due Approvals Works" }
                ]
            },
            year: {
                center: { value: "12,450", label: "Total Projects" },
                cards: [
                    { value: "8,200", label: "Total Contract Works" },
                    { value: "3,100", label: "Total Paid Works" },
                    { value: "850", label: "Due Payments Works" },
                    { value: "300", label: "Due Approvals Works" }
                ]
            }
        }
    };

    const currentData = (db as any)[mode][timeFilter];

    return (
        <div className="flex flex-col h-full w-full overflow-y-auto xl:overflow-visible">
            {/* Header: Title | Filters | Action */}
            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 xl:gap-0 mb-6 px-1 mt-2 border-b border-zinc-100 pb-3 shrink-0">

                {/* Left: Title */}
                <div className="text-[#312e81] text-[16px] font-bold w-full xl:w-[25%]">
                    Freelance
                </div>

                {/* Center: Time Filters */}
                <div className="flex items-center gap-4 md:gap-6 overflow-x-auto w-full xl:w-auto no-scrollbar">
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
                                    layoutId="filter-underline"
                                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#4338ca] rounded-full"
                                />
                            )}
                        </button>
                    ))}
                </div>

                {/* Right: Toggle Button */}
                <div className="w-full xl:w-[25%] flex justify-start xl:justify-end">
                    <button
                        onClick={toggleMode}
                        className="px-3 py-1.5 border border-zinc-200 text-zinc-600 text-[11px] font-semibold rounded-lg hover:bg-zinc-50 hover:text-zinc-900 transition-all bg-white shadow-sm active:scale-95"
                    >
                        {mode === 'count' ? 'Change to Amount' : 'Change to Work'}
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col xl:flex-row gap-6 w-full items-center min-h-0">
                {/* Left: Donut Chart */}
                <div className="w-full xl:w-[45%] flex items-center justify-center py-4 xl:py-0 shrink-0">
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
                                key={`${mode}-${timeFilter}-${index}`}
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

export default FreelanceView;
