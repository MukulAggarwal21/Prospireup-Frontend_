'use client';

/**
 * @file StepStudentFields.tsx
 * @description Step 2 for STUDENT and SEMI_QUALIFIED — courseType + SRN.
 * Both roles share identical field requirements (courseType + srn).
 * Enter key triggers submit.
 */

import React from 'react';
import { ChevronDown, Loader2 } from 'lucide-react';
import { COURSE_TYPE_OPTIONS } from '@/features/auth/constants/auth.constants';
import type { AuthFormData, FieldErrors, UserRole } from '@/features/auth/types/auth.types';

interface StepStudentFieldsProps {
  role: UserRole;
  formData: AuthFormData;
  fieldErrors: FieldErrors;
  isLoading: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onSubmit: () => void;
  onBack: () => void;
}

const ROLE_LABELS: Partial<Record<UserRole, string>> = {
  STUDENT: 'Student Details',
  SEMI_QUALIFIED: 'Semi-Qualified Details',
};

const ROLE_SUBTITLES: Partial<Record<UserRole, string>> = {
  STUDENT: 'Provide your course and registration details',
  SEMI_QUALIFIED: 'Provide your course and registration details',
};

export function StepStudentFields({
  role,
  formData,
  fieldErrors,
  isLoading,
  onChange,
  onSubmit,
  onBack,
}: StepStudentFieldsProps) {
  const inputBase =
    'w-full px-4 py-3 bg-slate-50 border rounded-lg focus:outline-none transition-colors text-slate-900 placeholder-slate-400 text-sm';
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
          {ROLE_LABELS[role] ?? 'Your Details'}
        </h2>
        <p className="text-slate-500 text-sm font-light">
          {ROLE_SUBTITLES[role] ?? ''}
        </p>
      </div>

      <div className="space-y-4">
        {/* Course Type */}
        <div>
          <label htmlFor="student-courseType" className={labelBase}>
            Course Type
          </label>
          <div className="relative">
            <select
              id="student-courseType"
              name="courseType"
              value={formData.courseType}
              onChange={onChange}
              className={`${fieldErrors.courseType ? inputError : inputNormal} appearance-none cursor-pointer pr-10`}
            >
              <option value="">Select your course</option>
              {COURSE_TYPE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <ChevronDown className="w-4 h-4 text-slate-500" />
            </div>
          </div>
          {fieldErrors.courseType && (
            <p className="mt-1 text-xs text-red-500">{fieldErrors.courseType}</p>
          )}
        </div>

        {/* SRN */}
        <div>
          <label htmlFor="student-srn" className={labelBase}>
            Student Registration Number (SRN)
          </label>
          <input
            id="student-srn"
            name="srn"
            type="text"
            value={formData.srn}
            onChange={onChange}
            placeholder="e.g. CRO0692742"
            className={`${fieldErrors.srn ? inputError : inputNormal} uppercase`}
          />
          {fieldErrors.srn && (
            <p className="mt-1 text-xs text-red-500">{fieldErrors.srn}</p>
          )}
          <p className="mt-1.5 text-xs text-slate-400">
            SRN is issued by ICAI / ICSI / ICMAI at the time of enrolment.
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

        <div className="text-center pt-1">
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
