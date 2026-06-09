    // import React, { memo } from 'react';
    // import { ChevronRight, FileText, Users, CheckCircle, XCircle } from 'lucide-react';

    // /**
    //  * ApplicationPipelineCard — Shows application pipeline status
    //  * Displays: Total Applications, Shortlisted, Under Review, Rejected
    //  */

    // const PIPELINE_ICONS = {
    //     application: FileText,
    //     shortlisted: Users,
    //     review: CheckCircle,
    //     rejected: XCircle,
    // };

    // const PIPELINE_BG_COLORS = {
    //     application: 'bg-indigo-50',
    //     shortlisted: 'bg-amber-50',
    //     review: 'bg-emerald-50',
    //     rejected: 'bg-red-50',
    // };

    // const PIPELINE_ICON_COLORS = {
    //     application: 'text-indigo-500',
    //     shortlisted: 'text-amber-500',
    //     review: 'text-emerald-500',
    //     rejected: 'text-red-500',
    // };

    // interface PipelineItemProps {
    //     label: string;
    //     count: number;
    //     sublabel: string;
    //     iconType: keyof typeof PIPELINE_ICONS;
    // }

    // const PipelineItem = memo(({ label, count, sublabel, iconType }: PipelineItemProps) => {
    //     const IconComponent = PIPELINE_ICONS[iconType] || FileText;
    //     const bgColor = PIPELINE_BG_COLORS[iconType as keyof typeof PIPELINE_BG_COLORS] || 'bg-zinc-100';
    //     const iconColor = PIPELINE_ICON_COLORS[iconType as keyof typeof PIPELINE_ICON_COLORS] || 'text-zinc-500';

        
    //     return (
    //         <div className="flex items-center gap-3 py-2.5 px-1 group cursor-pointer bg-white hover:bg-zinc-50/50 rounded-lg transition-colors">
    //             <div className={`w-9 h-9 ${bgColor} rounded-lg flex items-center justify-center shrink-0`}>
    //                 <IconComponent size={16} className={iconColor} />
    //             </div>
    //             <div className="flex-1 min-w-0">
    //                 <div className="text-[12px] font-semibold text-zinc-900 leading-tight">{label}</div>
    //                 <div className="text-[10px] text-zinc-400 font-medium mt-0.5">{sublabel}</div>
    //             </div>
    //             <ChevronRight size={14} className="text-zinc-300 group-hover:text-zinc-500 transition-colors shrink-0" />
    //         </div>
    //     );
    // });

    // PipelineItem.displayName = 'PipelineItem';

    // interface PipelineItemData {
    //     id: string | number;
    //     label: string;
    //     count: number;
    //     sublabel: string;
    //     iconType: 'application' | 'shortlisted' | 'review' | 'rejected';
    // }

    // interface ApplicationPipelineCardProps {
    //     items?: PipelineItemData[];
    // }

    // const ApplicationPipelineCard = memo(({ items }: ApplicationPipelineCardProps) => (
    //     <div className="border border-zinc-200 rounded-lg p-4 bg-white shadow-sm flex flex-col h-full">
    //         <h3 className="text-[15px] font-bold text-zinc-900 mb-3 shrink-0">Application Pipeline</h3>
    //         <div className="flex-1 flex flex-col justify-between min-h-0">
    //             {items?.map((item) => (
    //                 <PipelineItem
    //                     key={item.id}
    //                     label={item.label}
    //                     count={item.count}
    //                     sublabel={item.sublabel}
    //                     iconType={item.iconType}
    //                 />
    //             ))}
    //         </div>
    //     </div>
    // ));

    // ApplicationPipelineCard.displayName = 'ApplicationPipelineCard';

    // export default ApplicationPipelineCard;



    import React, { memo } from 'react';
    import {
        ChevronRight,
        FileText,
        Users,
        CheckCircle,
        XCircle,
    } from 'lucide-react';

    /**
     * ApplicationPipelineCard
     *
     * Displays application pipeline metrics:
     * - Total Applications
     * - Shortlisted
     * - Under Review
     * - Rejected
     */

    const PIPELINE_CONFIG = {
        application: {
            icon: FileText,
            bgColor: 'bg-indigo-50',
            iconColor: 'text-indigo-600',
        },
        shortlisted: {
            icon: Users,
            bgColor: 'bg-amber-50',
            iconColor: 'text-amber-600',
        },
        review: {
            icon: CheckCircle,
            bgColor: 'bg-emerald-50',
            iconColor: 'text-emerald-600',
        },
        rejected: {
            icon: XCircle,
            bgColor: 'bg-red-50',
            iconColor: 'text-red-600',
        },
    } as const;

    type PipelineType = keyof typeof PIPELINE_CONFIG;

    export interface PipelineItemData {
        id: string | number;
        label: string;
        count: number;
        sublabel?: string;
        iconType: PipelineType;
        onClick?: () => void;
    }

type PipelineItemProps = PipelineItemData;
    const PipelineItem = memo(
        ({
            label,
            count,
            sublabel,
            iconType,
            onClick,
        }: PipelineItemProps) => {
            const config = PIPELINE_CONFIG[iconType];
            const Icon = config.icon;

            return (
                <button
                    type="button"
                    onClick={onClick}
                    disabled={!onClick}
                    aria-label={`${label}: ${count}`}
                    className={`
                        w-full
                        flex
                        items-center
                        gap-3
                        rounded-xl
                        p-3
                        text-left
                        transition-all
                        duration-200
                        bg-white
                        hover:bg-zinc-50
                        focus:outline-none
                        focus:ring-2
                        focus:ring-indigo-500
                        disabled:cursor-default
                        disabled:hover:bg-white
                    `}
                >
                    <div
                        className={`
                            h-10
                            w-10
                            shrink-0
                            rounded-lg
                            flex
                            items-center
                            justify-center
                            ${config.bgColor}
                        `}
                    >
                        <Icon
                            size={18}
                            className={config.iconColor}
                        />
                    </div>

                    <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-3">
                            <span className="truncate text-sm font-semibold text-zinc-900">
                                {label}
                            </span>

                        
                        </div>

                        {sublabel && (
                            <p className="mt-1 text-xs text-zinc-500 truncate">
                                {sublabel}
                            </p>
                        )}
                    </div>

                        <ChevronRight
                            size={16}
                            className="shrink-0 text-zinc-400"
                        />
                </button>
            );
        }
    );

    PipelineItem.displayName = 'PipelineItem';

    interface ApplicationPipelineCardProps {
        items?: PipelineItemData[];
        title?: string;
    }

    const ApplicationPipelineCard = memo(
        ({
            items = [],
            title = 'Application Pipeline',
        }: ApplicationPipelineCardProps) => {
            return (
                <section
                    aria-labelledby="application-pipeline-title"
                    className="
                        h-full
                        rounded-xl
                        border
                        border-zinc-200
                        bg-white
                        p-4
                        shadow-sm
                    "
                >
                    <div className="mb-4">
                        <h3
                            id="application-pipeline-title"
                            className="
                                text-base
                                font-bold
                                text-zinc-900
                            "
                        >
                            {title}
                        </h3>
                    </div>

                    {items.length === 0 ? (
                        <div
                            className="
                                flex
                                min-h-45
                                items-center
                                justify-center
                                rounded-lg
                                border
                                border-dashed
                                border-zinc-200
                            "
                        >
                            <p className="text-sm text-zinc-500">
                                No pipeline data available
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {items.map((item) => (
                                <PipelineItem
                                    key={item.id}
                                    {...item}
                                />
                            ))}
                        </div>
                    )}
                </section>
            );
        }
    );

    ApplicationPipelineCard.displayName = 'ApplicationPipelineCard';

    export default ApplicationPipelineCard;