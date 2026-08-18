import React, { memo, useMemo } from 'react';

/**
 * ExpenseChart — SVG-based area chart for expenses
 * Renders an inline SVG chart with gradient fill, matching the design
 * The chart stretches to fill the full width of its container
 */

const CHART_WIDTH = 520;
const CHART_HEIGHT = 200;
const PADDING = { top: 15, right: 15, bottom: 30, left: 40 };

interface ExpenseData {
    month: string;
    amount: number;
}

interface ExpenseChartProps {
    data?: ExpenseData[];
}

const ExpenseChart = memo(({ data }: ExpenseChartProps) => {
    const chartData = useMemo(() => {
        if (!data || !Array.isArray(data) || data.length === 0) return null;

        const maxVal = Math.max(...data.map((d) => d.amount));
        if (maxVal === 0) return null;

        const plotWidth = CHART_WIDTH - PADDING.left - PADDING.right;
        const plotHeight = CHART_HEIGHT - PADDING.top - PADDING.bottom;

        const points = data.map((d, i) => ({
            x: PADDING.left + (i / (data.length - 1)) * plotWidth,
            y: PADDING.top + plotHeight - (d.amount / maxVal) * plotHeight,
            label: d.month,
            value: d.amount,
        }));

        const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
        const areaPath = `${linePath} L${points[points.length - 1].x},${PADDING.top + plotHeight} L${PADDING.left},${PADDING.top + plotHeight} Z`;

        // Y-axis ticks
        const yTicks = [0, 10000, 20000, 50000, 100000].filter(v => v <= maxVal * 1.2);
        if (yTicks[yTicks.length - 1] < maxVal) {
            yTicks.push(Math.ceil(maxVal / 10000) * 10000);
        }

        return { points, linePath, areaPath, maxVal, plotWidth, plotHeight, yTicks };
    }, [data]);

    const formatYLabel = (val: number) => {
        if (val >= 100000) return `${val / 100000}L`;
        if (val >= 1000) return `${val / 1000}k`;
        return val.toString();
    };

    return (
        <div className="border border-zinc-200 rounded-lg p-4 bg-white shadow-sm flex flex-col h-full">
            <div className="flex items-center justify-between mb-2 shrink-0">
                <h3 className="text-[15px] font-bold text-zinc-900">Expenses</h3>
                <button className="flex items-center gap-1 text-[11px] text-zinc-500 font-medium hover:text-zinc-700 transition-colors">
                    Monthly
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M6 9l6 6 6-6" />
                    </svg>
                </button>
            </div>
            <div className="flex-1 w-full" style={{ minHeight: '200px' }}>
                {chartData ? (
                    <svg
                        viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
                        className="w-full h-full"
                        preserveAspectRatio="xMidYMid meet"
                    >
                        <defs>
                            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#818CF8" stopOpacity="0.25" />
                                <stop offset="100%" stopColor="#818CF8" stopOpacity="0.01" />
                            </linearGradient>
                        </defs>

                        {/* Grid lines + Y-axis labels */}
                        {chartData.yTicks.map((tick) => {
                            const y = PADDING.top + chartData.plotHeight - (tick / chartData.maxVal) * chartData.plotHeight;
                            return (
                                <g key={tick}>
                                    <line
                                        x1={PADDING.left}
                                        y1={y}
                                        x2={CHART_WIDTH - PADDING.right}
                                        y2={y}
                                        stroke="#F4F4F5"
                                        strokeWidth="1"
                                    />
                                    <text
                                        x={PADDING.left - 8}
                                        y={y + 4}
                                        textAnchor="end"
                                        fill="#A1A1AA"
                                        fontSize="12"
                                        fontWeight="500"
                                        fontFamily="Inter, system-ui, sans-serif"
                                    >
                                        {formatYLabel(tick)}
                                    </text>
                                </g>
                            );
                        })}

                        {/* Area fill */}
                        <path d={chartData.areaPath} fill="url(#chartGradient)" />

                        {/* Line */}
                        <path d={chartData.linePath} fill="none" stroke="#818CF8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

                        {/* X-axis month labels */}
                        {chartData.points.map((p) => (
                            <text
                                key={p.label}
                                x={p.x}
                                y={CHART_HEIGHT - 8}
                                textAnchor="middle"
                                fill="#A1A1AA"
                                fontSize="12"
                                fontWeight="500"
                                fontFamily="Inter, system-ui, sans-serif"
                            >
                                {p.label}
                            </text>
                        ))}

                        {/* Data points */}
                        {chartData.points.map((p) => (
                            <circle
                                key={`dot-${p.label}`}
                                cx={p.x}
                                cy={p.y}
                                r="3.5"
                                fill="white"
                                stroke="#818CF8"
                                strokeWidth="2"
                            />
                        ))}
                    </svg>
                ) : (
                    <div className="flex items-center justify-center h-full text-zinc-400 text-[12px]">No chart data available</div>
                )}
            </div>
        </div>
    );
});

ExpenseChart.displayName = 'ExpenseChart';

export default ExpenseChart;
