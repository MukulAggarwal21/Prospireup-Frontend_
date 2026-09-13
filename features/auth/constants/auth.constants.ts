/**
 * @file auth.constants.ts
 * @description Static data constants used across the auth feature.
 * Keeps UI option lists and API route mappings in one place, away from components.
 */

import type { CourseType, EntityType, UserRole } from '@/features/auth/types/auth.types';

// ─── Role Select Options ────────────────────────────────────────────────────────

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
}

/** Ordered list of roles shown in the signup role dropdown. */
export const ROLE_OPTIONS: SelectOption<UserRole>[] = [
  { value: 'RECRUITER',      label: 'Recruiter' },
  { value: 'STUDENT',        label: 'Student' },
  { value: 'SEMI_QUALIFIED', label: 'Semi-Qualified' },
  { value: 'QUALIFIED',      label: 'Qualified' },
  { value: 'PAID_ASSISTANT', label: 'Paid Assistant' },
];

/** Entity type options shown when role === 'RECRUITER'. */
export const ENTITY_TYPE_OPTIONS: SelectOption<EntityType>[] = [
  { value: 'COMPANY', label: 'Company' },
  { value: 'CA_FIRM', label: 'CA Firm' },
];

/** Course type options shown for Student / Semi-Qualified / Qualified. */
export const COURSE_TYPE_OPTIONS: SelectOption<CourseType>[] = [
  { value: 'CA',  label: 'CA (Chartered Accountant)' },
  { value: 'CS',  label: 'CS (Company Secretary)' },
  { value: 'CMA', label: 'CMA (Cost & Mgmt Accountant)' },
  { value: 'CFA', label: 'CFA (Chartered Financial Analyst)' },
];

// ─── API Endpoint Mapping ───────────────────────────────────────────────────────

/** Maps each UserRole to the backend signup endpoint segment. */
export const ROLE_SIGNUP_ENDPOINT: Record<UserRole, string> = {
  RECRUITER:      'recruiter',
  STUDENT:        'student',
  SEMI_QUALIFIED: 'semi-qualified',
  QUALIFIED:      'qualified',
  PAID_ASSISTANT: 'paid-assistant',
};

// ─── Step Flow Control ──────────────────────────────────────────────────────────

/**
 * Roles that require a second step of role-specific fields before reaching OTP.
 * PAID_ASSISTANT skips step 2 entirely.
 */
export const ROLES_WITH_ROLE_FIELDS_STEP = new Set<UserRole>([
  'RECRUITER',
  'STUDENT',
  'SEMI_QUALIFIED',
  'QUALIFIED',
]);

// ─── Dashboard Redirect Mapping ─────────────────────────────────────────────────

/**
 * Where to send the user after successful OTP verification / login.
 * RECRUITER uses the existing full dashboard (with sidebar/layout).
 * All other roles go to dedicated top-level routes that bypass the recruiter layout.
 */
export const ROLE_DASHBOARD_PATH: Record<UserRole, string> = {
  RECRUITER:      '/dashboard',
  STUDENT:        '/home/candidate',
  SEMI_QUALIFIED: '/home/candidate',
  QUALIFIED:      '/home/candidate',
  PAID_ASSISTANT: '/home/candidate',
};

// ─── Misc ────────────────────────────────────────────────────────────────────────

/** Maximum allowed OTP verification attempts per session. */
export const MAX_OTP_ATTEMPTS = 5;

/** OTP length (digits). */
export const OTP_LENGTH = 6;
