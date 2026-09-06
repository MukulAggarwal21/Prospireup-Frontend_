'use client';

/**
 * @file StepCommonFields.tsx
 * @description Step 1 of the signup flow — common fields shared by all roles.
 * Fully responsive. Displays inline field errors below each input.
 * Enter key triggers the Continue action.
 */

import React, { useState } from 'react';
import { ChevronDown, Eye, EyeOff, Info } from 'lucide-react';
import { ROLE_OPTIONS } from '@/features/auth/constants/auth.constants';
import type { AuthFormData, FieldErrors } from '@/features/auth/types/auth.types';

interface StepCommonFieldsProps {
  formData: AuthFormData;
  fieldErrors: FieldErrors;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onNext: () => void;
  onSwitchToLogin: () => void;
}

export function StepCommonFields({
  formData,
  fieldErrors,
  onChange,
  onNext,
  onSwitchToLogin,
}: StepCommonFieldsProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordInfo, setShowPasswordInfo] = useState(false);

  const inputBase =
    'w-full px-4 py-3 bg-slate-50 border rounded-lg focus:outline-none transition-colors text-slate-900 placeholder-slate-400 text-sm';
  const inputNormal = `${inputBase} border-slate-200 focus:border-blue-500`;
  const inputError = `${inputBase} border-red-400 focus:border-red-500 bg-red-50`;
  const labelBase = 'block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5';

  /** Allow pressing Enter anywhere in the form to advance to the next step. */
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onNext();
    }
  };

  return (
    // onKeyDown on the wrapper catches Enter from any field inside
    <div onKeyDown={handleKeyDown}>
      {/* Header */}
      <div className="text-center mb-6 mt-1">
        <h2 className="text-2xl sm:text-3xl font-serif text-slate-900 mb-1.5">
          Join the Elite
        </h2>
        <p className="text-slate-500 text-sm font-light tracking-wide">
          Elevate your Financial Career with ProspireUp
        </p>
      </div>

      <div className="space-y-4">
        {/* First & Last Name */}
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
              className={fieldErrors.firstName ? inputError : inputNormal}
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
              className={fieldErrors.lastName ? inputError : inputNormal}
            />
            {fieldErrors.lastName && (
              <p className="mt-1 text-xs text-red-500">{fieldErrors.lastName}</p>
            )}
          </div>
        </div>

        {/* Email */}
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
            className={fieldErrors.email ? inputError : inputNormal}
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-red-500">{fieldErrors.email}</p>
          )}
        </div>

        {/* Password */}
        <div>
          {/* Label row with info icon */}
          <div className="flex items-center gap-1.5 mb-1.5">
            <label
              htmlFor="signup-password"
              className="text-xs font-semibold text-slate-500 uppercase tracking-widest leading-none"
            >
              Password
            </label>
            {/* Info icon — click to toggle requirement tooltip */}
            <div className="relative inline-flex items-center">
              <button
                type="button"
                aria-label="Password requirements"
                onClick={() => setShowPasswordInfo((v) => !v)}
                onBlur={() => setShowPasswordInfo(false)}
                className="inline-flex items-center justify-center text-slate-400 hover:text-blue-500 transition-colors focus:outline-none leading-none"
              >
                <Info size={12} className="shrink-0" />
              </button>
              {showPasswordInfo && (
                <div className="absolute left-0 bottom-full mb-2 z-20 w-60 bg-slate-900 text-white text-xs rounded-lg px-3 py-2.5 shadow-xl leading-relaxed">
                  <p className="font-semibold mb-1">Password must contain:</p>
                  <ul className="space-y-0.5 list-disc list-inside text-slate-300">
                    <li>At least 8 characters</li>
                    <li>At least 1 letter</li>
                    <li>At least 1 number</li>
                    <li>At least 1 special character</li>
                  </ul>
                  {/* Caret */}
                  <div className="absolute -bottom-1.5 left-2 w-3 h-3 bg-slate-900 rotate-45" />
                </div>
              )}
            </div>
          </div>

          <div className="relative">
            <input
              id="signup-password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={formData.password}
              onChange={onChange}
              placeholder="••••••••"
              className={`${fieldErrors.password ? inputError : inputNormal} pr-11`}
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
          {fieldErrors.password && (
            <p className="mt-1 text-xs text-red-500">{fieldErrors.password}</p>
          )}
        </div>

        {/* Role */}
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
              className={`${fieldErrors.role ? inputError : inputNormal} appearance-none cursor-pointer pr-10`}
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

        {/* CTA */}
        <button
          type="button"
          onClick={onNext}
          className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold uppercase tracking-widest py-3.5 rounded-lg transition-colors text-xs mt-2"
        >
          Continue
        </button>
      </div>

      {/* Footer */}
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
