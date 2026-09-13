'use client';

/**
 * @file StepCommonFields.tsx
 * @description Step 1 of the signup flow — common fields shared by all roles.
 * Fully responsive. Displays inline field errors below each input.
 * Password field shows a live 4-rule checklist; Enter key advances the step.
 */

import React, { useMemo, useState } from 'react';
import { Check, ChevronDown, Eye, EyeOff } from 'lucide-react';
import { ROLE_OPTIONS } from '@/features/auth/constants/auth.constants';
import type { AuthFormData, FieldErrors } from '@/features/auth/types/auth.types';

// ─── Password Rule Definitions ────────────────────────────────────────────────

interface PasswordRule {
  /** Short label shown in the checklist. */
  label: string;
  test: (value: string) => boolean;
}

const PASSWORD_RULES: PasswordRule[] = [
  { label: 'At least 8 characters',       test: (v) => v.length >= 8 },
  { label: 'At least 1 uppercase letter', test: (v) => /[A-Z]/.test(v) },
  { label: 'At least 1 lowercase letter', test: (v) => /[a-z]/.test(v) },
  { label: 'At least 1 number',           test: (v) => /\d/.test(v) },
];

// ─── Props ────────────────────────────────────────────────────────────────────

interface StepCommonFieldsProps {
  formData: AuthFormData;
  fieldErrors: FieldErrors;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onNext: () => void;
  onSwitchToLogin: () => void;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function StepCommonFields({
  formData,
  fieldErrors,
  onChange,
  onNext,
  onSwitchToLogin,
}: StepCommonFieldsProps) {
  const [showPassword, setShowPassword] = useState(false);

  // ── Shared style tokens ──────────────────────────────────────────────────────
  const inputBase =
    'w-full px-4 py-3 bg-slate-50 border rounded-lg focus:outline-none transition-colors text-slate-900 placeholder-slate-400 text-sm';
  const inputNormal = `${inputBase} border-slate-200 focus:border-blue-500`;
  const inputErrorCls = `${inputBase} border-red-400 focus:border-red-500 bg-red-50`;
  const labelBase =
    'block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5';

  // ── Password rule pass/fail map ──────────────────────────────────────────────
  const ruleResults = useMemo(
    () => PASSWORD_RULES.map((rule) => rule.test(formData.password)),
    [formData.password],
  );

  const allRulesPassed = ruleResults.every(Boolean);
  const passwordHasInput = formData.password.length > 0;

  /** Allow pressing Enter anywhere in the form to advance to the next step. */
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onNext();
    }
  };

  return (
    <div onKeyDown={handleKeyDown}>
      {/* ── Header ────────────────────────────────────────────────────────── */}
      <div className="text-center mb-6 mt-1">
        <h2 className="text-2xl sm:text-3xl font-serif text-slate-900 mb-1.5">
          Join the Elite
        </h2>
        <p className="text-slate-500 text-sm font-light tracking-wide">
          Elevate your Financial Career with ProspireUp
        </p>
      </div>

      <div className="space-y-4">
        {/* ── First & Last Name ──────────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="signup-firstName" className={labelBase}>
              First Name
            </label>
            <input
              id="signup-firstName"
              name="firstName"
              type="text"
              autoComplete="given-name"
              value={formData.firstName}
              onChange={onChange}
              placeholder="John"
              className={fieldErrors.firstName ? inputErrorCls : inputNormal}
            />
            {fieldErrors.firstName && (
              <p className="mt-1 text-xs text-red-500">{fieldErrors.firstName}</p>
            )}
          </div>
          <div>
            <label htmlFor="signup-lastName" className={labelBase}>
              Last Name
            </label>
            <input
              id="signup-lastName"
              name="lastName"
              type="text"
              autoComplete="family-name"
              value={formData.lastName}
              onChange={onChange}
              placeholder="Doe"
              className={fieldErrors.lastName ? inputErrorCls : inputNormal}
            />
            {fieldErrors.lastName && (
              <p className="mt-1 text-xs text-red-500">{fieldErrors.lastName}</p>
            )}
          </div>
        </div>

        {/* ── Email ─────────────────────────────────────────────────────── */}
        <div>
          <label htmlFor="signup-email" className={labelBase}>
            Email Address
          </label>
          <input
            id="signup-email"
            name="email"
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={onChange}
            placeholder="john@example.com"
            className={fieldErrors.email ? inputErrorCls : inputNormal}
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-red-500">{fieldErrors.email}</p>
          )}
        </div>

        {/* ── Password ──────────────────────────────────────────────────── */}
        <div>
          <label
            htmlFor="signup-password"
            className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5"
          >
            Password
          </label>

          {/* Input with show/hide toggle */}
          <div className="relative">
            <input
              id="signup-password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={formData.password}
              onChange={onChange}
              placeholder="••••••••"
              className={`${
                fieldErrors.password ? inputErrorCls : inputNormal
              } pr-11`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>

          {/*
            Live password rule checklist.
            – Shown as soon as the user starts typing (passwordHasInput).
            – Rules that pass get a green checkmark; pending rules show an indicator.
            – When all rules pass, the list disappears.
          */}
          {passwordHasInput && !allRulesPassed && (
            <ul className="mt-2 space-y-1">
              {PASSWORD_RULES.map((rule, i) => {
                const passed = ruleResults[i];
                return (
                  <li
                    key={rule.label}
                    className={`flex items-center gap-1.5 text-xs font-medium transition-colors ${
                      passed ? 'text-emerald-600' : 'text-slate-500'
                    }`}
                  >
                    {passed ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 stroke-[2.5]" />
                    ) : (
                      <span className="w-3.5 h-3.5 flex items-center justify-center flex-shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                      </span>
                    )}
                    {rule.label}
                  </li>
                );
              })}
            </ul>
          )}

          {/*
            Error message:
            - When field is empty and submitted: "Password is required."
            - When user submitted with failing rules: show custom combined error message
          */}
          {fieldErrors.password && !passwordHasInput && (
            <p className="mt-1 text-xs text-red-500">Password is required.</p>
          )}
          {fieldErrors.password && passwordHasInput && !allRulesPassed && (
            <p className="mt-1 text-xs text-red-500">{fieldErrors.password}</p>
          )}
        </div>

        {/* ── Role ──────────────────────────────────────────────────────── */}
        <div>
          <label htmlFor="signup-role" className={labelBase}>
            I am a
          </label>
          <div className="relative">
            <select
              id="signup-role"
              name="role"
              value={formData.role}
              onChange={onChange}
              className={`${
                fieldErrors.role ? inputErrorCls : inputNormal
              } appearance-none cursor-pointer pr-10`}
            >
              <option value="">Select your profession</option>
              {ROLE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <ChevronDown className="w-4 h-4 text-slate-500" />
            </div>
          </div>
          {fieldErrors.role && (
            <p className="mt-1 text-xs text-red-500">{fieldErrors.role}</p>
          )}
        </div>

        {/* ── CTA ───────────────────────────────────────────────────────── */}
        <button
          type="button"
          onClick={onNext}
          className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold uppercase tracking-widest py-3.5 rounded-lg transition-colors text-xs mt-2"
        >
          Continue
        </button>
      </div>

      {/* ── Footer ────────────────────────────────────────────────────────── */}
      <div className="text-center mt-5">
        <p className="text-sm text-slate-500">
          Already have an account?{' '}
          <button
            type="button"
            onClick={onSwitchToLogin}
            className="text-blue-600 hover:text-blue-800 font-semibold transition-colors"
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
}
