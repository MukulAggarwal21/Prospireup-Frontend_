import React, { memo } from 'react';
import ToggleSwitch from './ToggleSwitch';

/**
 * NotificationsSection — Notification toggles organized by category.
 *
 * Layout:
 * Row 1: Job & Articleship (2-col: New Applications | Interview Scheduled)
 * Row 2: Freelance (2-col: New Freelance Requests | Work Submission Updates)
 * Row 3: Payment & Escrow Updates (single left)
 * Row 4: Messaging (left col) | Platform Alerts (right col)
 *         New Messages         | Market Insights
 * Row 5: Email Alerts (left)   | Feature Updates (right)
 *         Newsletter Alerts    |
 */

import { NotificationData } from '@/types/profile';
import type { NotificationSettings } from '@/services/profile.service';

interface NotificationsSectionProps {
    notifications: NotificationData | null;
    savingNotifications: Record<string, boolean>;
    onToggle: (key: keyof NotificationSettings) => void | Promise<void>;
}

const NotificationsSection = memo(({ notifications, savingNotifications, onToggle }: NotificationsSectionProps) => {
    if (!notifications) return null;

    return (
        <div
            id="panel-notifications"
            role="tabpanel"
            aria-labelledby="tab-notifications"
            className="animate-in fade-in duration-300"
        >
            <div className="bg-white rounded-xl border border-zinc-100 shadow-sm p-4 md:p-6 space-y-6 md:space-y-8">

                {/* ── Job & Articleship ── */}
                <div>
                    <h3 className="text-sm md:text-base font-bold text-zinc-800 mb-4 md:mb-5" style={{ fontFamily: 'Outfit, sans-serif' }}>
                        Job & Articleship
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-5">
                        <ToggleRow
                            id="newApplications"
                            label="New Applications"
                            description="Get in-app alerts when candidates apply to your job or articleship."
                            enabled={notifications.newApplications}
                            saving={savingNotifications.newApplications}
                            onToggle={() => onToggle('newApplications')}
                        />
                        <ToggleRow
                            id="interviewScheduled"
                            label="Interview Scheduled"
                            description="Get in-app alerts when interviews are scheduled, rescheduled, or cancelled."
                            enabled={notifications.interviewScheduled}
                            saving={savingNotifications.interviewScheduled}
                            onToggle={() => onToggle('interviewScheduled')}
                        />
                    </div>
                </div>

                {/* ── Freelance ── */}
                <div>
                    <h3 className="text-sm md:text-base font-bold text-zinc-800 mb-4 md:mb-5" style={{ fontFamily: 'Outfit, sans-serif' }}>
                        Freelance
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-5">
                        <ToggleRow
                            id="newFreelanceRequests"
                            label="New Freelance Requests"
                            description="Get in-app alerts when a client assigns you a new freelance task."
                            enabled={notifications.newFreelanceRequests}
                            saving={savingNotifications.newFreelanceRequests}
                            onToggle={() => onToggle('newFreelanceRequests')}
                        />
                        <ToggleRow
                            id="workSubmissionUpdates"
                            label="Work Submission Updates"
                            description="Get in-app alerts when freelancers submit work for your review."
                            enabled={notifications.workSubmissionUpdates}
                            saving={savingNotifications.workSubmissionUpdates}
                            onToggle={() => onToggle('workSubmissionUpdates')}
                        />
                    </div>
                </div>

                {/* ── Payment & Escrow ── */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                    <ToggleRow
                        id="paymentEscrowUpdates"
                        label="Payment & Escrow Updates"
                        description="Get notified when payments are released, held, or disputed."
                        enabled={notifications.paymentEscrowUpdates}
                        saving={savingNotifications.paymentEscrowUpdates}
                        onToggle={() => onToggle('paymentEscrowUpdates')}
                    />
                    {/* Empty right cell for alignment */}
                    <div className="hidden md:block" />
                </div>

                {/* ── Messaging (left) + Platform Alerts (right) ── */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                    {/* Left Column */}
                    <div className="space-y-8">
                        {/* Messaging */}
                        <div>
                            <h3 className="text-sm md:text-base font-bold text-zinc-800 mb-4 md:mb-5" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                Messaging
                            </h3>
                            <ToggleRow
                                id="newMessages"
                                label="New Messages"
                                description="Get in-app alerts whenever you receive a new message."
                                enabled={notifications.newMessages}
                                saving={savingNotifications.newMessages}
                                onToggle={() => onToggle('newMessages')}
                            />
                        </div>

                        {/* Email Alerts */}
                        <div>
                            <h3 className="text-sm md:text-base font-bold text-zinc-800 mb-4 md:mb-5" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                Email Alerts (Only Newsletter)
                            </h3>
                            <ToggleRow
                                id="newsletterAlerts"
                                label="Newsletter Alerts"
                                description="Get Email alerts whenever you receive a Newsletter."
                                enabled={notifications.newsletterAlerts}
                                saving={savingNotifications.newsletterAlerts}
                                onToggle={() => onToggle('newsletterAlerts')}
                            />
                        </div>
                    </div>

                    {/* Right Column */}
                    <div>
                        <h3 className="text-sm md:text-base font-bold text-zinc-800 mb-4 md:mb-5" style={{ fontFamily: 'Outfit, sans-serif' }}>
                            Platform Alerts
                        </h3>
                        <div className="space-y-5">
                            <ToggleRow
                                id="marketInsights"
                                label="Market Insights"
                                description="Receive monthly newsletters with CA job trends, salary insights, and platform highlights."
                                enabled={notifications.marketInsights}
                                saving={savingNotifications.marketInsights}
                                onToggle={() => onToggle('marketInsights')}
                            />
                            <ToggleRow
                                id="featureUpdates"
                                label="Feature Updates"
                                description="Get in-app alerts when new tools or features are launched."
                                enabled={notifications.featureUpdates}
                                saving={savingNotifications.featureUpdates}
                                onToggle={() => onToggle('featureUpdates')}
                            />
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
});

/* ─── Reusable Toggle Row ────────────────────────────── */

interface ToggleRowProps {
    id: string;
    label: string;
    description: string;
    enabled: boolean;
    saving?: boolean;
    onToggle: () => void;
}

const ToggleRow = memo(({ id, label, description, enabled, saving, onToggle }: ToggleRowProps) => (
    <div>
        <div className="flex items-center justify-between gap-3">
            <span className="text-[13px] md:text-sm font-semibold text-zinc-700">{label}</span>
            <ToggleSwitch
                id={`toggle-${id}`}
                enabled={enabled}
                saving={saving}
                onToggle={onToggle}
                label={label}
            />
        </div>
        <p className="text-[11px] md:text-xs text-zinc-400 mt-1 md:mt-1.5 pr-12 md:pr-16">{description}</p>
    </div>
));

ToggleRow.displayName = 'ToggleRow';
NotificationsSection.displayName = 'NotificationsSection';
export default NotificationsSection;
