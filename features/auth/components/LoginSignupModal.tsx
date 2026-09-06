'use client';

/**
 * @file LoginSignupModal.tsx
 * @description Responsive modal shell for the entire auth flow.
 *
 * Responsibilities:
 *   - Renders the backdrop, card container, close button
 *   - Reads mode + signupStep from useAuthFlow
 *   - Delegates rendering to the appropriate step component
 *   - Resets the flow on close
 *
 * No business logic lives here — everything is in useAuthFlow.
 */

import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useAuthFlow } from '@/features/auth/hooks/useAuthFlow';
import { StepCommonFields }    from '@/features/auth/components/steps/StepCommonFields';
import { StepRecruiterFields } from '@/features/auth/components/steps/StepRecruiterFields';
import { StepStudentFields }   from '@/features/auth/components/steps/StepStudentFields';
import { StepQualifiedFields } from '@/features/auth/components/steps/StepQualifiedFields';
import { StepOtpVerification } from '@/features/auth/components/steps/StepOtpVerification';
import { LoginForm }           from '@/features/auth/components/LoginForm';
import type { UserRole }       from '@/features/auth/types/auth.types';

// ─── Props ─────────────────────────────────────────────────────────────────────

interface LoginSignupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// ─── Step 2 Component Resolver ─────────────────────────────────────────────────

/**
 * Returns the correct step-2 component element based on the selected role.
 * Memoisation is handled by the parent since this is called inline.
 */
function RoleFieldsStep({
  role,
  flow,
}: {
  role: UserRole;
  flow: ReturnType<typeof useAuthFlow>;
}) {
  switch (role) {
    case 'RECRUITER':
      return (
        <StepRecruiterFields
          formData={flow.formData}
          fieldErrors={flow.fieldErrors}
          isLoading={flow.isLoading}
          onChange={flow.handleChange}
          onSubmit={flow.handleRoleFieldsNext}
          onBack={flow.goBack}
        />
      );
    case 'STUDENT':
    case 'SEMI_QUALIFIED':
      return (
        <StepStudentFields
          role={role}
          formData={flow.formData}
          fieldErrors={flow.fieldErrors}
          isLoading={flow.isLoading}
          onChange={flow.handleChange}
          onSubmit={flow.handleRoleFieldsNext}
          onBack={flow.goBack}
        />
      );
    case 'QUALIFIED':
      return (
        <StepQualifiedFields
          formData={flow.formData}
          fieldErrors={flow.fieldErrors}
          isLoading={flow.isLoading}
          onChange={flow.handleChange}
          onSubmit={flow.handleRoleFieldsNext}
          onBack={flow.goBack}
        />
      );
    default:
      return null;
  }
}

// ─── Modal ─────────────────────────────────────────────────────────────────────

export default function LoginSignupModal({ isOpen, onClose }: LoginSignupModalProps) {
  const flow = useAuthFlow();

  // Lock body scroll when modal is open (prevents background scroll on mobile)
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleClose = () => {
    onClose();
    // Delay reset so close animation finishes first
    setTimeout(flow.resetFlow, 300);
  };

  // Dismiss on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) handleClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const role = flow.formData.role as UserRole | '';

  return (
    /* Overlay */
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Authentication"
      className={`
        fixed inset-0 z-[100] flex items-end sm:items-center justify-center
        transition-all duration-300
        ${isOpen ? 'visible' : 'invisible pointer-events-none'}
      `}
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={handleClose}
        aria-hidden="true"
      />

      {/*
        Card:
        - Mobile: slides up from bottom, full-width, rounded top corners, comfortable responsive padding
        - sm+: centered card, max-w-[500px], fully rounded
      */}
      <div
        className={`
          relative bg-white w-full sm:max-w-[500px] sm:mx-4
          rounded-t-2xl sm:rounded-2xl
          shadow-2xl
          px-4 xs:px-6 sm:px-8 pt-5 pb-6 sm:py-8
          max-h-[90dvh] sm:max-h-[88vh] overflow-y-auto overscroll-contain
          transform transition-all duration-300
          ${isOpen ? 'translate-y-0 sm:scale-100 sm:translate-y-0' : 'translate-y-full sm:translate-y-4 sm:scale-95'}
        `}
      >
        {/* Drag handle (mobile only) */}
        <div className="sm:hidden flex justify-center mb-3 -mt-1">
          <div className="w-10 h-1 bg-slate-300 rounded-full" />
        </div>

        {/* Close button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close"
          className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 p-1.5 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all"
        >
          <X size={20} strokeWidth={2} />
        </button>

        {/* ── Login Mode ──────────────────────────────────────────── */}
        {flow.mode === 'login' && (
          <LoginForm
            loginErrors={flow.loginErrors}
            isLoading={flow.isLoading}
            onSubmit={flow.handleLoginSubmit}
            onSwitchToSignup={() => flow.setMode('signup')}
          />
        )}

        {/* ── Signup Mode ─────────────────────────────────────────── */}
        {flow.mode === 'signup' && (
          <>
            {/* Step 1: Common Fields */}
            {flow.signupStep === 'COMMON' && (
              <StepCommonFields
                formData={flow.formData}
                fieldErrors={flow.fieldErrors}
                onChange={flow.handleChange}
                onNext={flow.handleCommonFieldsNext}
                onSwitchToLogin={() => flow.setMode('login')}
              />
            )}

            {/* Step 2: Role-specific Fields */}
            {flow.signupStep === 'ROLE_FIELDS' && role && (
              <RoleFieldsStep role={role} flow={flow} />
            )}

            {/* Step 3: OTP Verification */}
            {flow.signupStep === 'OTP' && (
              <StepOtpVerification
                email={flow.formData.email}
                otpDigits={flow.otpDigits}
                otpAttemptsLeft={flow.otpAttemptsLeft}
                otpError={flow.fieldErrors.otp}
                isLoading={flow.isLoading}
                onOtpChange={flow.handleOtpChange}
                onSubmit={flow.handleOtpSubmit}
                onResend={flow.handleResendOtp}
                onBack={flow.goBack}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
