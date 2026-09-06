/**
 * @file auth.validators.ts
 * @description Pure, side-effect-free frontend validation functions for auth fields.
 *
 * Rules enforced here (frontend responsibility):
 *   firstName / lastName : required, 2–50 chars, no digits
 *   email               : required, valid email format
 *   password            : required, min 8 chars, ≥1 letter, ≥1 digit, ≥1 special char
 *   role / courseType   : required selection
 *   otp                 : exactly 6 numeric digits
 *
 * NOT validated here (backend responsibility):
 *   frn, cin, srn, mrn  : only checked for non-empty presence
 */

import type { AuthFormData, FieldErrors, UserRole } from '@/features/auth/types/auth.types';
import { ROLES_WITH_ROLE_FIELDS_STEP } from '@/features/auth/constants/auth.constants';

// ─── Individual Field Validators ──────────────────────────────────────────────
// Each returns an error string or null (no error).

export function validateFirstName(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return 'First name is required.';
  if (trimmed.length < 2) return 'First name must be at least 2 characters.';
  if (trimmed.length > 50) return 'First name must be 50 characters or fewer.';
  if (/\d/.test(trimmed)) return 'First name must not contain numbers.';
  return null;
}

export function validateLastName(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return 'Last name is required.';
  if (trimmed.length < 2) return 'Last name must be at least 2 characters.';
  if (trimmed.length > 50) return 'Last name must be 50 characters or fewer.';
  if (/\d/.test(trimmed)) return 'Last name must not contain numbers.';
  return null;
}

export function validateEmail(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return 'Email address is required.';
  // RFC 5321-compatible basic regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmed)) return 'Please enter a valid email address.';
  return null;
}

export function validatePassword(value: string): string | null {
  if (!value) return 'Password is required.';
  if (value.length < 8) return 'Password must be at least 8 characters.';
  if (!/[a-zA-Z]/.test(value)) return 'Password must contain at least 1 letter.';
  if (!/\d/.test(value)) return 'Password must contain at least 1 number.';
  if (!/[^a-zA-Z0-9]/.test(value)) return 'Password must contain at least 1 special character.';
  return null;
}

export function validateRole(value: string): string | null {
  if (!value) return 'Please select your role to continue.';
  return null;
}

export function validateCourseType(value: string): string | null {
  if (!value) return 'Please select your course type.';
  return null;
}

/** Validates presence only — format is backend's responsibility. */
export function validateRequiredIdentifier(value: string, fieldLabel: string): string | null {
  if (!value.trim()) return `${fieldLabel} is required.`;
  return null;
}

/** OTP: exactly 6 numeric digits. */
export function validateOtp(digits: string[]): string | null {
  const code = digits.join('');
  if (code.length !== 6) return 'Please enter the complete 6-digit code.';
  if (!/^\d{6}$/.test(code)) return 'OTP must contain digits only.';
  return null;
}

// ─── Step-Level Validators ────────────────────────────────────────────────────
// These collect errors for all fields on a given step and return a FieldErrors map.
// An empty object means all fields passed.

/** Validate Step 1 — Common fields (all roles). */
export function validateCommonFields(data: AuthFormData): FieldErrors {
  const errors: FieldErrors = {};

  const firstNameError = validateFirstName(data.firstName);
  if (firstNameError) errors.firstName = firstNameError;

  const lastNameError = validateLastName(data.lastName);
  if (lastNameError) errors.lastName = lastNameError;

  const emailError = validateEmail(data.email);
  if (emailError) errors.email = emailError;

  const passwordError = validatePassword(data.password);
  if (passwordError) errors.password = passwordError;

  const roleError = validateRole(data.role);
  if (roleError) errors.role = roleError;

  return errors;
}

/** Validate Step 2 — Recruiter-specific fields. */
export function validateRecruiterFields(data: AuthFormData): FieldErrors {
  const errors: FieldErrors = {};

  if (data.entityType === 'CA_FIRM') {
    const err = validateRequiredIdentifier(data.frn, 'FRN');
    if (err) errors.frn = err;
  } else {
    const err = validateRequiredIdentifier(data.cin, 'CIN');
    if (err) errors.cin = err;
  }

  return errors;
}

/** Validate Step 2 — Student / Semi-Qualified fields. */
export function validateStudentOrSemiQualifiedFields(data: AuthFormData): FieldErrors {
  const errors: FieldErrors = {};

  const courseError = validateCourseType(data.courseType);
  if (courseError) errors.courseType = courseError;

  const srnError = validateRequiredIdentifier(data.srn, 'SRN');
  if (srnError) errors.srn = srnError;

  return errors;
}

/** Validate Step 2 — Qualified fields. */
export function validateQualifiedFields(data: AuthFormData): FieldErrors {
  const errors: FieldErrors = {};

  const courseError = validateCourseType(data.courseType);
  if (courseError) errors.courseType = courseError;

  const mrnError = validateRequiredIdentifier(data.mrn, 'MRN');
  if (mrnError) errors.mrn = mrnError;

  return errors;
}

/**
 * Returns the correct step-2 validator for the given role.
 * Returns null for PAID_ASSISTANT (no step 2).
 */
export function getRoleFieldsValidator(
  role: UserRole,
): ((data: AuthFormData) => FieldErrors) | null {
  if (!ROLES_WITH_ROLE_FIELDS_STEP.has(role)) return null;

  switch (role) {
    case 'RECRUITER':      return validateRecruiterFields;
    case 'STUDENT':        return validateStudentOrSemiQualifiedFields;
    case 'SEMI_QUALIFIED': return validateStudentOrSemiQualifiedFields;
    case 'QUALIFIED':      return validateQualifiedFields;
    default:               return null;
  }
}

// ─── Login Validators ─────────────────────────────────────────────────────────

export interface LoginFieldErrors {
  email?: string;
  password?: string;
}

export function validateLoginFields(email: string, password: string): LoginFieldErrors {
  const errors: LoginFieldErrors = {};

  const emailError = validateEmail(email);
  if (emailError) errors.email = emailError;

  if (!password) errors.password = 'Password is required.';

  return errors;
}
