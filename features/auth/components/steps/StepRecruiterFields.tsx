'use client';

/**
 * @file StepRecruiterFields.tsx
 * @description Step 2 for RECRUITER — entity type selection + FRN or CIN.
 * Enter key triggers submit.
 */

import React from 'react';
import { ChevronDown, Loader2 } from 'lucide-react';
import { ENTITY_TYPE_OPTIONS } from '@/features/auth/constants/auth.constants';
import type { AuthFormData, FieldErrors } from '@/features/auth/types/auth.types';

interface StepRecruiterFieldsProps {
  formData: AuthFormData;
  fieldErrors: FieldErrors;
  isLoading: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onSubmit: () => void;
  onBack: () => void;
}

export function StepRecruiterFields({
  formData,
  fieldErrors,
  isLoading,
  onChange,
  onSubmit,
  onBack,
}: StepRecruiterFieldsProps) {
  const isCAFirm = formData.entityType === 'CA_FIRM';
  const identifierField = isCAFirm ? 'frn' : 'cin';
  const identifierLabel = isCAFirm ? 'FRN Number' : 'CIN Number';
  const identifierPlaceholder = isCAFirm
    ? 'e.g. L3989AS'
    : 'e.g. L17110MH1973PLC019786';
  const identifierError = fieldErrors[identifierField];

  const inputBase =
    'w-full px-4 py-3 bg-slate-50 border rounded-lg focus:outline-none transition-colors text-slate-900 placeholder-slate-400 text-sm uppercase';
  const inputNormal = `${inputBase} border-slate-200 focus:border-blue-500`;
  const inputError = `${inputBase} border-red-400 focus:border-red-500 bg-red-50`;
  const labelBase = 'block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5';

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isLoading) {
      e.preventDefault();
      onSubmit();
    }
  };

  return (
    <div onKeyDown={handleKeyDown}>
      {/* Header */}
      <div className="text-center mb-6 mt-1">
        <h2 className="text-2xl sm:text-3xl font-serif text-slate-900 mb-1.5">
          Recruiter Details
        </h2>
        <p className="text-slate-500 text-sm font-light">
          Verify your organisation identity
        </p>
      </div>

      <div className="space-y-4">
        {/* Entity Type */}
        <div>
          <label htmlFor="recruiter-entityType" className={labelBase}>
            Entity Type
          </label>
          <div className="relative">
            <select
              id="recruiter-entityType"
              name="entityType"
              value={formData.entityType}
              onChange={onChange}
              className={`${inputNormal} appearance-none cursor-pointer pr-10`}
            >
              {ENTITY_TYPE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <ChevronDown className="w-4 h-4 text-slate-500" />
            </div>
          </div>
        </div>

        {/* FRN / CIN */}
        <div>
          <label htmlFor={`recruiter-${identifierField}`} className={labelBase}>
            {identifierLabel}
          </label>
          <input
            id={`recruiter-${identifierField}`}
            name={identifierField}
            type="text"
            value={formData[identifierField as 'frn' | 'cin']}
            onChange={onChange}
            placeholder={identifierPlaceholder}
            className={identifierError ? inputError : inputNormal}
          />
          {identifierError && (
            <p className="mt-1 text-xs text-red-500">{identifierError}</p>
          )}
          <p className="mt-1.5 text-xs text-slate-400">
            {isCAFirm
              ? 'Firm Registration Number assigned by ICAI.'
              : 'Corporate Identification Number from MCA.'}
          </p>
        </div>

        {/* Submit */}
        <button
          type="button"
          onClick={onSubmit}
          disabled={isLoading}
          className="w-full flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:opacity-60 text-white font-bold uppercase tracking-widest py-3.5 rounded-lg transition-colors text-xs mt-2"
        >
          {isLoading && <Loader2 className="animate-spin" size={16} />}
          {isLoading ? 'Sending Code…' : 'Send Verification Code'}
        </button>

        {/* Footer */}
        <div className="text-center space-y-2 pt-1">
          <p className="text-xs text-slate-500">
            By continuing you agree to our{' '}
            <button type="button" className="text-slate-900 hover:underline font-medium">
              Terms &amp; Conditions
            </button>
          </p>
          <button
            type="button"
            onClick={onBack}
            className="text-xs text-slate-400 hover:text-slate-900 transition-colors"
          >
            ← Go back
          </button>
        </div>
      </div>
    </div>
  );
}
