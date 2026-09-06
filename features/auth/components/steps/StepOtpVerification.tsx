'use client';

/**
 * @file StepOtpVerification.tsx
 * @description OTP verification step — 6 digit boxes with auto-advance, backspace
 * support, attempt counter, 60s countdown timer before resend, and fully responsive layout.
 */

import React, { useState, useEffect, useRef } from 'react';
import { Loader2, RefreshCw, ArrowLeft } from 'lucide-react';
import { MAX_OTP_ATTEMPTS, OTP_LENGTH } from '@/features/auth/constants/auth.constants';

const RESEND_TIMEOUT_SECONDS = 60;

interface StepOtpVerificationProps {
  email: string;
  otpDigits: string[];
  otpAttemptsLeft: number;
  otpError?: string;
  isLoading: boolean;
  onOtpChange: (index: number, value: string) => void;
  onSubmit: () => void;
  onResend: () => void;
  onBack: () => void;
}

export function StepOtpVerification({
  email,
  otpDigits,
  otpAttemptsLeft,
  otpError,
  isLoading,
  onOtpChange,
  onSubmit,
  onResend,
  onBack,
}: StepOtpVerificationProps) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [countdown, setCountdown] = useState<number>(RESEND_TIMEOUT_SECONDS);

  // 60-second countdown timer for Resend button
  useEffect(() => {
    if (countdown <= 0) return;

    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [countdown]);

  // Auto-focus first box when step mounts
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === 'Backspace') {
      if (otpDigits[index]) {
        // Clear current box
        onOtpChange(index, '');
      } else if (index > 0) {
        // Move to previous box and clear it
        onOtpChange(index - 1, '');
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH);
    pasted.split('').forEach((char, i) => onOtpChange(i, char));
    const nextFocus = Math.min(pasted.length, OTP_LENGTH - 1);
    inputRefs.current[nextFocus]?.focus();
  };

  const handleResendClick = async () => {
    if (countdown > 0 || isLoading) return;
    await onResend();
    setCountdown(RESEND_TIMEOUT_SECONDS);
  };

  const attemptsExhausted = otpAttemptsLeft <= 0;
  const maskedEmail = email.replace(/(.{2}).+(@.+)/, '$1***$2');

  return (
    <div className="w-full max-w-full">
      {/* Header */}
      <div className="text-center mb-5 sm:mb-6 mt-1 px-1">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-serif text-slate-900 mb-1.5">
          Verify Your Email
        </h2>
        <p className="text-slate-500 text-xs sm:text-sm">
          We sent a 6-digit code to{' '}
          <span className="font-semibold text-slate-800 break-all">{maskedEmail}</span>
        </p>
        <p className="text-slate-400 text-[11px] sm:text-xs mt-1">Code expires in 10 minutes</p>
      </div>

      <div className="space-y-5 sm:space-y-6">
        {/* OTP Input Boxes */}
        <div
          className="flex justify-center items-center gap-1.5 xs:gap-2 sm:gap-3 w-full max-w-full"
          role="group"
          aria-label="OTP verification code"
        >
          {otpDigits.map((digit, idx) => (
            <input
              key={idx}
              ref={(el) => { inputRefs.current[idx] = el; }}
              id={`otp-input-${idx}`}
              type="text"
              inputMode="numeric"
              pattern="\d*"
              maxLength={1}
              value={digit}
              onChange={(e) => onOtpChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              onPaste={idx === 0 ? handlePaste : undefined}
              disabled={attemptsExhausted}
              aria-label={`OTP digit ${idx + 1}`}
              className={`
                w-9 h-11 xs:w-10 xs:h-12 sm:w-12 sm:h-14 bg-slate-50 border rounded-lg sm:rounded-xl
                text-center text-lg xs:text-xl font-bold text-slate-900 focus:outline-none transition-all
                ${digit ? 'border-blue-500 bg-blue-50/50' : 'border-slate-200'}
                ${otpError ? 'border-red-400 bg-red-50' : ''}
                ${attemptsExhausted ? 'opacity-50 cursor-not-allowed' : 'focus:border-blue-500 focus:shadow-[0_0_0_3px_rgba(59,130,246,0.15)]'}
              `}
            />
          ))}
        </div>

        {/* Error / Attempts counter */}
        {otpError && (
          <p className="text-center text-xs text-red-500 font-medium">{otpError}</p>
        )}
        {!attemptsExhausted && otpAttemptsLeft < MAX_OTP_ATTEMPTS && (
          <p className="text-center text-xs text-amber-600 font-medium">
            {otpAttemptsLeft} attempt{otpAttemptsLeft !== 1 ? 's' : ''} remaining
          </p>
        )}
        {attemptsExhausted && (
          <p className="text-center text-xs text-red-500 font-medium">
            Maximum attempts reached. Please request a new code.
          </p>
        )}

        {/* Submit */}
        <button
          type="button"
          onClick={onSubmit}
          disabled={isLoading || attemptsExhausted}
          className="w-full flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:opacity-60 text-white font-bold uppercase tracking-widest py-3 sm:py-3.5 rounded-lg transition-all text-xs shadow-sm hover:shadow active:scale-[0.99]"
        >
          {isLoading && <Loader2 className="animate-spin" size={16} />}
          {isLoading ? 'Verifying…' : 'Verify & Continue'}
        </button>

        {/* Footer */}
        <div className="text-center space-y-3 pt-1">
          <div className="text-xs text-slate-500 flex items-center justify-center gap-1.5 flex-wrap">
            <span>Didn&apos;t receive the code?</span>
            {countdown > 0 ? (
              <span className="text-slate-400 font-medium inline-flex items-center gap-1">
                Resend in <strong className="text-slate-600 font-semibold">{countdown}s</strong>
              </span>
            ) : (
              <button
                type="button"
                onClick={handleResendClick}
                disabled={isLoading}
                className="inline-flex items-center gap-1.5 font-semibold text-blue-600 hover:text-blue-700 active:text-blue-800 transition-colors disabled:opacity-50"
              >
                <RefreshCw size={12} className={isLoading ? 'animate-spin' : ''} />
                Resend Code
              </button>
            )}
          </div>

          <div>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-700 transition-colors"
            >
              <ArrowLeft size={13} />
              <span>Go back</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
