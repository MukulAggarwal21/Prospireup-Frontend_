'use client';

import React from 'react';
import { Loader2, ChevronDown } from 'lucide-react';
import { LogoUpload } from './LogoUpload';
import { useRecruiterOnboarding } from '../hooks/useRecruiterOnboarding';

// ── Static option lists ──────────────────────────────────────────────────────
// TODO: Replace with API-fetched options if needed
const EMPLOYEE_COUNT_OPTIONS = [
  '1 - 10',
  '11 - 50',
  '51 - 200',
  '201 - 500',
  '501 - 1000',
  '1000+',
];

const CA_FIRM_TYPE_OPTIONS = [
  { value: 'PARTNERSHIP', label: 'Partnership Firm' },
  { value: 'SOLE_PROPRIETORSHIP', label: 'Sole Proprietorship' },
  { value: 'LLP', label: 'Limited Liability Partnership (LLP)' },
  { value: 'OTHERS', label: 'Others' },
];
// ────────────────────────────────────────────────────────────────────────────

// Shared input class — kept as a constant for easy theme tweaking later
const inputCls =
  'w-full px-3 py-2.5 text-sm text-zinc-800 bg-white border border-zinc-200 rounded-lg outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all placeholder:text-zinc-400';

interface FieldProps {
  label: string;
  children: React.ReactNode;
}

const Field = ({ label, children }: FieldProps) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">
      {label}
    </label>
    {children}
  </div>
);

const CheckboxRow = ({
  id,
  checked,
  onToggle,
  children,
}: {
  id: string;
  checked: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) => (
  <label
    htmlFor={id}
    className="flex items-start gap-3 cursor-pointer group select-none"
  >
    <button
      id={id}
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={onToggle}
      className={`mt-0.5 w-4 h-4 rounded border-2 flex items-center justify-center transition-all shrink-0 ${
        checked
          ? 'bg-zinc-900 border-zinc-900'
          : 'border-zinc-300 bg-white group-hover:border-zinc-500'
      }`}
    >
      {checked && (
        <svg
          className="w-2.5 h-2.5 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={3}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      )}
    </button>
    <span className="text-sm text-zinc-600 leading-snug">{children}</span>
  </label>
);

export const RecruiterOnboardingForm = () => {
  const {
    formData,
    loading,
    handleChange,
    handleLogoChange,
    handleEntityTypeChange,
    handleCheckboxToggle,
    handleSubmit,
    handleSkip,
  } = useRecruiterOnboarding();

  return (
    <div className="flex flex-col h-full bg-white">

      {/* ── Top breadcrumb / skip bar ─────────────────────────────────── */}
      <div className="shrink-0 flex items-center justify-between px-5 sm:px-8 py-3 border-b border-zinc-100">
        <div className="flex items-center gap-2 text-xs text-zinc-400 font-medium">
          <span className="text-zinc-700">Set-Up Your Profile</span>
        </div>

        <button
          id="onboarding-skip-btn"
          type="button"
          onClick={handleSkip}
          className="text-xs font-semibold text-zinc-600 hover:text-zinc-900 px-4 py-1.5 border border-zinc-200 rounded-md hover:bg-zinc-50 transition-colors"
        >
          Skip
        </button>
      </div>

      {/* ── Scrollable form body ──────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 sm:px-8 py-6">
        <div className="mx-auto space-y-6">

          {/* Logo */}
          <div>
            <p className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider mb-3">
              Logo
            </p>
            <LogoUpload preview={formData.logoPreview} onFileChange={handleLogoChange} />
          </div>

          <div className="h-px bg-zinc-100" />

          {/* Company Name */}
          <Field label="Name Of the Company">
            <input
              id="onboarding-company-name"
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              placeholder="Eg: Google, Microsoft, Etc."
              className={inputCls}
            />
          </Field>

          {/* Work Email */}
          <Field label="Work Email">
            <input
              id="onboarding-work-email"
              type="email"
              name="workEmail"
              value={formData.workEmail}
              onChange={handleChange}
              placeholder="Eg: Shubham@ProspireUp.In"
              className={inputCls}
            />
          </Field>

          {/* Company Description */}
          <Field label="Company Description">
            <textarea
              id="onboarding-description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Eg: Brief overview of your company, culture, and mission..."
              rows={3}
              className={`${inputCls} resize-none`}
            />
          </Field>

          {/* Row: Employee Count + Role + Area */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Field label="Employee Count">
              <div className="relative">
                <select
                  id="onboarding-employee-count"
                  name="employeeCount"
                  value={formData.employeeCount}
                  onChange={handleChange}
                  className={`${inputCls} appearance-none pr-8`}
                >
                  <option value="">1 - 2 Employee</option>
                  {EMPLOYEE_COUNT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-400 pointer-events-none" />
              </div>
            </Field>

            <Field label="Your Role in the Company">
              <input
                id="onboarding-role"
                type="text"
                name="recruiterRole"
                value={formData.recruiterRole}
                onChange={handleChange}
                placeholder="Eg: HR"
                className={inputCls}
              />
            </Field>
          </div>

          {/* Row: Area Address */}
          <div className="grid grid-cols-1 gap-4">
            <Field label="Area Address">
              <input
                id="onboarding-area-address"
                type="text"
                name="areaAddress"
                value={formData.areaAddress}
                onChange={handleChange}
                placeholder="Eg: Sarojini Nagar, Barakhamba Road, Block C-15"
                className={inputCls}
              />
            </Field>
          </div>

          {/* Row: City, State, Country */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Field label="Company City">
              <input
                id="onboarding-city"
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Ex: New Delhi"
                className={inputCls}
              />
            </Field>

            <Field label="State">
              <input
                id="onboarding-state"
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="Ex: Delhi"
                className={inputCls}
              />
            </Field>

            <Field label="Country">
              <input
                id="onboarding-country"
                type="text"
                name="country"
                value={formData.country}
                onChange={handleChange}
                placeholder="Ex: India"
                className={inputCls}
              />
            </Field>
          </div>

          {/* Row: Online Presence */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="LinkedIn Profile">
              <input
                id="onboarding-linkedin"
                type="url"
                name="linkedinProfile"
                value={formData.linkedinProfile}
                onChange={handleChange}
                placeholder="https://linkedin.com/company/xyz-ca"
                className={inputCls}
              />
            </Field>

            <Field label="Website">
              <input
                id="onboarding-website"
                type="url"
                name="website"
                value={formData.website}
                onChange={handleChange}
                placeholder="https://xyzca.com"
                className={inputCls}
              />
            </Field>
          </div>

          {/* Entity Type */}
          <div>
            <p className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider mb-3">
              You're CA FIRM Or COMPANY
            </p>
            <div className="flex gap-6">
              {(['CA_FIRM', 'COMPANY'] as const).map((type) => (
                <button
                  key={type}
                  id={`onboarding-entity-${type.toLowerCase()}`}
                  type="button"
                  onClick={() => handleEntityTypeChange(type)}
                  className="flex items-center gap-2 group"
                >
                  <div
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${
                      formData.entityType === type
                        ? 'border-blue-500 bg-blue-500'
                        : 'border-zinc-300 bg-white group-hover:border-blue-400'
                    }`}
                  >
                    {formData.entityType === type && (
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    )}
                  </div>
                  <span className="text-sm font-medium text-zinc-700">
                    {type === 'CA_FIRM' ? 'CA FIRM' : 'COMPANY'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Conditional: CA FIRM Type or CIN */}
          {formData.entityType === 'CA_FIRM' ? (
            <Field label="CA FIRM Type">
              <div className="relative">
                <select
                  id="onboarding-ca-firm-type"
                  name="firmType"
                  value={formData.firmType}
                  onChange={handleChange}
                  className={`${inputCls} appearance-none pr-8`}
                >
                  <option value="">Select An Option</option>
                  {CA_FIRM_TYPE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-400 pointer-events-none" />
              </div>
            </Field>
          ) : (
            <Field label="CIN Number">
              <input
                id="onboarding-cin"
                type="text"
                name="cin"
                value={formData.cin}
                onChange={handleChange}
                placeholder="Enter 21 Digit CIN"
                className={`${inputCls} uppercase`}
                maxLength={21}
              />
            </Field>
          )}

          <div className="h-px bg-zinc-100" />

          {/* Confirmation checkboxes */}
          <div className="space-y-3.5 pb-2">
            <CheckboxRow
              id="onboarding-authorized"
              checked={formData.isAuthorizedRecruiter}
              onToggle={() => handleCheckboxToggle('isAuthorizedRecruiter')}
            >
              I confirm, I am an authorized recruiter on behalf of my Company/Firm
            </CheckboxRow>

            <CheckboxRow
              id="onboarding-terms"
              checked={formData.acceptedTermsAndConditions}
              onToggle={() => handleCheckboxToggle('acceptedTermsAndConditions')}
            >
              Accept Terms and Condition of ProspireUp
            </CheckboxRow>
          </div>

          {/* Bottom breathing room */}
          <div className="h-2" />
        </div>
      </div>

      {/* ── Sticky footer with Confirm button ────────────────────────── */}
      <div className="shrink-0 flex justify-end items-center px-5 sm:px-8 py-4 border-t border-zinc-100 bg-white">
        <button
          id="onboarding-confirm-btn"
          type="button"
          onClick={handleSubmit}
          disabled={loading}
          className="flex items-center gap-2 px-8 py-2.5 bg-zinc-900 hover:bg-zinc-700 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-lg transition-colors"
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          {loading ? 'Saving...' : 'Confirm'}
        </button>
      </div>
    </div>
  );
};
