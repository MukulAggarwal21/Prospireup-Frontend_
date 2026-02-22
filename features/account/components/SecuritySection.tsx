import React, { memo } from 'react';
import ToggleSwitch from './ToggleSwitch';
import ChangePasswordForm from './ChangePasswordForm';
import { SecurityData, PasswordState } from '@/types/profile';
import type { SecuritySettings } from '@/services/profile.service';

/**
 * SecuritySection — Security toggles grid + password manager form.
 *
 * Mobile: Single column toggles.
 * Desktop: 2-column grid.
 */

const SECURITY_TOGGLES = [
    // Row 1
    {
        key: 'twoFactorAuth',
        label: 'Two Factor Authentication (2FA)',
        description: 'Require Two Factor Authentication',
    },
    {
        key: 'publicCompanyProfile',
        label: 'Public Company Profile',
        description: 'Enable Public Company Profile',
    },
    // Row 2
    {
        key: 'assignmentConfidentiality',
        label: 'Assignment Confidentiality Mode',
        description: 'Hide your active and past assignments from public profile.',
    },
    {
        key: 'analyticsConsent',
        label: 'Analytics Consent',
        description: 'Enable Disable Analytics Consent',
    },
    // Row 3
    {
        key: 'sessionTimeout',
        label: 'Session Timeout',
        description: 'Enable Session Timeout',
    },
    {
        key: 'securityAlerts',
        label: 'Security Alerts',
        description: 'Enable Security Alerts',
    },
] as const satisfies readonly { key: keyof SecuritySettings; label: string; description: string }[];

interface ChangePasswordData {
    oldPassword: string;
    newPassword: string;
}

interface ChangePasswordResult {
    success: boolean;
    error?: string;
}

interface SecuritySectionProps {
    security: SecurityData | null;
    savingSecurity: Record<string, boolean>;
    onToggle: (key: keyof SecuritySettings) => void | Promise<void>;
    passwordState: PasswordState;
    onChangePassword: (data: ChangePasswordData) => Promise<ChangePasswordResult>;
    onResetPasswordState: () => void;
}

const SecuritySection = memo(({
    security,
    savingSecurity,
    onToggle,
    passwordState,
    onChangePassword,
    onResetPasswordState,
}: SecuritySectionProps) => {
    if (!security) return null;

    return (
        <div
            id="panel-security"
            role="tabpanel"
            aria-labelledby="tab-security"
            className="animate-in fade-in duration-300"
        >
            <div className="bg-white rounded-xl border border-zinc-100 shadow-sm p-4 md:p-6">
                <h2 className="text-base font-bold text-zinc-800 mb-5 md:mb-6" style={{ fontFamily: 'Outfit, sans-serif' }}>
                    Security
                </h2>

                {/* Toggles Grid — 1 col mobile, 2 cols desktop */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-5 md:gap-y-6">
                    {SECURITY_TOGGLES.map((toggle) => (
                        <SecurityToggleRow
                            key={toggle.key}
                            toggle={toggle}
                            enabled={security[toggle.key]}
                            saving={savingSecurity[toggle.key]}
                            onToggle={() => onToggle(toggle.key)}
                        />
                    ))}
                </div>

                {/* Password Manager */}
                <ChangePasswordForm
                    onSubmit={onChangePassword}
                    passwordState={passwordState}
                    onCancel={onResetPasswordState}
                />
            </div>
        </div>
    );
});

/* ─── Sub-component ──────────────────────────────────── */

interface SecurityToggleRowProps {
    toggle: {
        key: string;
        label: string;
        description: string;
    };
    enabled: boolean;
    saving?: boolean;
    onToggle: () => void;
}

const SecurityToggleRow = memo(({ toggle, enabled, saving, onToggle }: SecurityToggleRowProps) => (
    <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
            <div className="text-[13px] md:text-sm font-semibold text-zinc-700">{toggle.label}</div>
            <div className="text-[11px] md:text-xs text-zinc-400 mt-0.5">{toggle.description}</div>
        </div>
        <ToggleSwitch
            id={`toggle-${toggle.key}`}
            enabled={enabled}
            saving={saving}
            onToggle={onToggle}
            label={toggle.label}
        />
    </div>
));

SecurityToggleRow.displayName = 'SecurityToggleRow';
SecuritySection.displayName = 'SecuritySection';
export default SecuritySection;
