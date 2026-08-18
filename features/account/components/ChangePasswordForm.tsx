import React, { useState, useCallback, memo } from 'react';

/**
 * ChangePasswordForm — Collapsible password change section.
 *
 * Default state: Shows "Change Password" title + button
 * Expanded state: Shows full form with Old/New/Confirm password fields
 */
import { PasswordState } from '../types/profile.types';

interface ChangePasswordFormProps {
    onSubmit: (data: any) => Promise<any>;
    passwordState: PasswordState;
    onCancel?: () => void;
}

const ChangePasswordForm = memo(({ onSubmit, passwordState, onCancel }: ChangePasswordFormProps) => {
    const [isOpen, setIsOpen] = useState(false);

    const [form, setForm] = useState({
        oldPassword: '',
        newPassword: '',
        confirmPassword: '',
    });

    const [visibility, setVisibility] = useState({
        oldPassword: false,
        newPassword: false,
        confirmPassword: false,
    });

    const [touched, setTouched] = useState<Partial<Record<keyof typeof form, boolean>>>({});

    // ── Validation Rules ──
    const validations = {
        minLength: form.newPassword.length >= 8,
        hasUpperLower: /[a-z]/.test(form.newPassword) && /[A-Z]/.test(form.newPassword),
        hasSpecial: /[!@#$%^&*(),.?":{}|<>]/.test(form.newPassword),
    };

    const passwordsMatch = form.newPassword === form.confirmPassword;
    const allValid =
        form.oldPassword.length > 0 &&
        validations.minLength &&
        validations.hasUpperLower &&
        validations.hasSpecial &&
        passwordsMatch &&
        form.confirmPassword.length > 0;

    const handleChange = useCallback((field: keyof typeof form, value: string) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        setTouched((prev) => ({ ...prev, [field]: true }));
    }, []);

    const toggleVisibility = useCallback((field: keyof typeof visibility) => {
        setVisibility((prev) => ({ ...prev, [field]: !prev[field] }));
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!allValid) return;

        const res = await onSubmit({
            oldPassword: form.oldPassword,
            newPassword: form.newPassword,
        });

        if (res?.success) {
            setForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
            setTouched({});
            setIsOpen(false);
        }
    };

    const handleClose = () => {
        setForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
        setTouched({});
        setIsOpen(false);
        onCancel?.();
    };

    return (
        <div className="mt-8 pt-6 border-t border-zinc-100">
            {/* Collapsed State — Title + Button */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h3 className="text-sm md:text-base font-bold text-zinc-800" style={{ fontFamily: 'Outfit, sans-serif' }}>
                        Change Password
                    </h3>
                    <p className="text-xs md:text-sm text-zinc-400 mt-1">Update your account password securely.</p>
                </div>
                {!isOpen && (
                    <button
                        id="open-change-password-btn"
                        type="button"
                        onClick={() => setIsOpen(true)}
                        className="px-5 md:px-6 py-2 md:py-2.5 bg-[#2d3282] text-white text-xs md:text-sm font-semibold rounded-lg hover:bg-[#222770] active:scale-[0.97] transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer whitespace-nowrap self-start sm:self-auto"
                    >
                        Change Password
                    </button>
                )}
            </div>

            {/* Expanded State — Password Form */}
            {isOpen && (
                <form onSubmit={handleSubmit} noValidate className="mt-6">
                    {/* Success Message */}
                    {passwordState.success && (
                        <div className="mb-4 px-4 py-3 bg-green-50 border border-green-200 rounded-lg text-sm text-green-700 flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                            Password updated successfully!
                        </div>
                    )}

                    {/* Error Message */}
                    {passwordState.error && (
                        <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700 flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                            </svg>
                            {passwordState.error}
                        </div>
                    )}

                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Password Fields */}
                        <div className="flex-1 space-y-5 max-w-md">
                            <PasswordField
                                id="old-password"
                                label="Old Password"
                                value={form.oldPassword}
                                visible={visibility.oldPassword}
                                onChange={(val) => handleChange('oldPassword', val)}
                                onToggleVisibility={() => toggleVisibility('oldPassword')}
                            />
                            <PasswordField
                                id="new-password"
                                label="New Password"
                                value={form.newPassword}
                                visible={visibility.newPassword}
                                onChange={(val) => handleChange('newPassword', val)}
                                onToggleVisibility={() => toggleVisibility('newPassword')}
                            />
                            <PasswordField
                                id="confirm-password"
                                label="Confirm Password"
                                value={form.confirmPassword}
                                visible={visibility.confirmPassword}
                                onChange={(val) => handleChange('confirmPassword', val)}
                                onToggleVisibility={() => toggleVisibility('confirmPassword')}
                                error={touched.confirmPassword && form.confirmPassword.length > 0 && !passwordsMatch}
                                errorMessage="Passwords do not match"
                            />
                        </div>

                        {/* Validation Notes */}
                        <div className="lg:pt-6">
                            <h4 className="text-sm font-bold text-zinc-700 mb-3">Note</h4>
                            <ul className="space-y-2">
                                <ValidationRule passed={validations.minLength} text="Minimum 8 characters." />
                                <ValidationRule passed={validations.hasUpperLower} text="Use combination of uppercase and lowercase letters." />
                                <ValidationRule passed={validations.hasSpecial} text="Use of special characters (e.g., !, @, #, $, %)" />
                            </ul>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex items-center gap-4 mt-6">
                        <button
                            id="update-password-btn"
                            type="submit"
                            disabled={!allValid || passwordState.loading}
                            className={`
                px-6 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200
                ${allValid && !passwordState.loading
                                    ? 'bg-[#2d3282] text-white hover:bg-[#222770] active:scale-[0.97] shadow-sm hover:shadow-md cursor-pointer'
                                    : 'bg-zinc-200 text-zinc-400 cursor-not-allowed'
                                }
              `}
                        >
                            {passwordState.loading ? (
                                <span className="flex items-center gap-2">
                                    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                    </svg>
                                    Updating...
                                </span>
                            ) : (
                                'Update Password'
                            )}
                        </button>
                        <button
                            type="button"
                            onClick={handleClose}
                            className="px-4 py-2.5 text-sm font-semibold text-zinc-600 hover:text-zinc-800 transition-colors cursor-pointer"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
});

/* ─── Sub-components ─────────────────────────────────── */

interface PasswordFieldProps {
    id: string;
    label: string;
    value: string;
    visible: boolean;
    onChange: (val: string) => void;
    onToggleVisibility: () => void;
    error?: boolean;
    errorMessage?: string;
}

const PasswordField = memo(({ id, label, value, visible, onChange, onToggleVisibility, error, errorMessage }: PasswordFieldProps) => (
    <div>
        <label htmlFor={id} className="block text-sm font-semibold text-zinc-700 mb-1.5">
            {label}
        </label>
        <div className="relative">
            <input
                id={id}
                type={visible ? 'text' : 'password'}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={`
          w-full px-4 py-2.5 text-sm rounded-lg border bg-white
          transition-colors duration-200
          focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500
          ${error ? 'border-red-300 bg-red-50/30' : 'border-zinc-200 hover:border-zinc-300'}
        `}
                autoComplete={label.includes('Old') ? 'current-password' : 'new-password'}
            />
            <button
                type="button"
                onClick={onToggleVisibility}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 transition-colors p-1"
                aria-label={visible ? 'Hide password' : 'Show password'}
                tabIndex={-1}
            >
                {visible ? <EyeIcon /> : <EyeOffIcon />}
            </button>
        </div>
        {error && errorMessage && (
            <p className="text-xs text-red-500 mt-1">{errorMessage}</p>
        )}
    </div>
));

interface ValidationRuleProps {
    passed: boolean;
    text: string;
}

const ValidationRule = memo(({ passed, text }: ValidationRuleProps) => (
    <li className="flex items-start gap-2 text-xs md:text-sm">
        <span className={`flex items-center justify-center w-5 h-5 rounded-full shrink-0 ${passed ? 'text-green-600' : 'text-zinc-300'}`}>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        </span>
        <span className={passed ? 'text-zinc-700' : 'text-zinc-400'}>{text}</span>
    </li>
));

/* ─── Icons ──────────────────────────────────────────── */

const EyeIcon = () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const EyeOffIcon = () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
    </svg>
);

PasswordField.displayName = 'PasswordField';
ValidationRule.displayName = 'ValidationRule';
ChangePasswordForm.displayName = 'ChangePasswordForm';
export default ChangePasswordForm;
