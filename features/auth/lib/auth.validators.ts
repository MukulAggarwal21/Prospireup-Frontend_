/**
 * @file auth.validators.ts
 * @description Pure, side-effect-free frontend validation functions for auth fields.
 *
 * Rules enforced here (frontend responsibility):
 *   firstName / lastName : required, 2–50 chars, no digits
 *   email               : required, valid email format
 *   password            : required, min 8 chars, ≥1 uppercase, ≥1 lowercase, ≥1 number
 *   role / courseType   : required selection
 *   otp                 : exactly 6 numeric digits
 *   frn                 : exactly 7 alphanumeric chars (ICAI)
 *   cin                 : exactly 21 alphanumeric chars (MCA)
 *   srn                 : CA=3L+7D | CS=9D/2D/4D | CMA=11D | CFA=9D
 *   mrn                 : CA=6D | CS=[AF]+4–5D | CMA=4–5D | CFA=9D
 */

import type { AuthFormData, CourseType, FieldErrors, UserRole } from '@/features/auth/types/auth.types';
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

  const failing: string[] = [];
  if (value.length < 8) failing.push('at least 8 characters');
  if (!/[A-Z]/.test(value)) failing.push('at least 1 uppercase letter');
  if (!/[a-z]/.test(value)) failing.push('at least 1 lowercase letter');
  if (!/\d/.test(value)) failing.push('at least 1 number');

  if (failing.length === 0) return null;

  // Produce a readable combined message for all failing rules.
  return `Password must contain: ${failing.join(', ')}.`;
}

export function validateRole(value: string): string | null {
  if (!value) return 'Please select your role to continue.';
  return null;
}

export function validateCourseType(value: string): string | null {
  if (!value) return 'Please select your course type.';
  return null;
}

// ─── Field-Specific Identifier Validators ────────────────────────────────────
// Two-tier messages:
//   Empty value  → "X is required."         (plain, no "Invalid" prefix)
//   Wrong format → "Invalid X — <hint>"     (format guidance inline)

/** FRN — Firm Registration Number (ICAI). Exactly 7 alphanumeric characters. */
export function validateFrn(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return 'FRN is required.';
  if (!/^[A-Z0-9]{7}$/i.test(trimmed))
    return 'Invalid FRN — must be exactly 7 alphanumeric characters.';
  return null;
}

/** CIN — Corporate Identification Number (MCA). Exactly 21 alphanumeric characters. */
export function validateCin(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return 'CIN is required.';
  if (!/^[A-Z0-9]{21}$/i.test(trimmed))
    return 'Invalid CIN — must be exactly 21 alphanumeric characters.';
  return null;
}

/**
 * SRN — Student Registration Number.
 * Format is strictly course-type dependent (source: ProspireUp format reference):
 *
 *   CA  — 3 alpha (region code) + 7 digits   = 10 chars   e.g. CRO0692741
 *   CS  — 9 digits / 2 digits / 4 digits     = 17 chars   e.g. 240907690/01/2021
 *   CMA — 11 pure digits                     = 11 chars   e.g. 2201078687
 *   CFA — 9 pure digits (Candidate ID)       = 9 chars    e.g. 201337455
 *
 * If courseType is not yet selected, only presence is checked.
 */
export function validateSrn(value: string, courseType: CourseType | ''): string | null {
  const trimmed = value.trim();
  if (!trimmed) return 'SRN is required.';

  // Cannot validate format until a course type is selected.
  if (!courseType) return null;

  switch (courseType) {
    case 'CA':
      // 3 uppercase letters (region code) + 7 digits = 10 chars  e.g. CRO0692741
      if (!/^[A-Z]{3}\d{7}$/i.test(trimmed))
        return 'Invalid CA SRN - must be exactly 10-digit alphanumeric character.';
      break;
    case 'CS':
      // 9 digits / 2 digits / 4 digits = 17 chars  e.g. 240907690/01/2021
      if (!/^\d{9}\/\d{2}\/\d{4}$/.test(trimmed))
        return 'Invalid CS SRN - must be exactly 17-digit numeric character with 2 slashes.';
      break;
    case 'CMA':
      // 11 pure digits  e.g. 2201078687
      if (!/^\d{11}$/.test(trimmed))
        return 'Invalid CMA SRN - must be exactly 11-digit numeric character.';
      break;
    case 'CFA':
      // 9 pure digits (Candidate ID)  e.g. 201337455
      if (!/^\d{9}$/.test(trimmed))
        return 'Invalid CFA Candidate ID (SRN) - must be exactly 9-digit numeric character.';
      break;
  }
  return null;
}

/**
 * MRN — Membership Registration Number (for Qualified members).
 * Format is strictly course-type dependent (source: ProspireUp format reference):
 *
 *   CA  — 6 pure digits                          e.g. 123456
 *   CS  — A or F prefix + 4–5 digits = 5–6 chars e.g. A4017, F14098
 *   CMA — 4–5 pure digits                        e.g. 4017, 14017
 *   CFA — 9 pure digits (Global Member ID)       e.g. 201337455
 *
 * If courseType is not yet selected, only presence is checked.
 */
export function validateMrn(value: string, courseType: CourseType | ''): string | null {
  const trimmed = value.trim();
  if (!trimmed) return 'MRN is required.';

  // Cannot validate format until a course type is selected.
  if (!courseType) return null;

  switch (courseType) {
    case 'CA':
      // Exactly 6 digits  e.g. 123456
      if (!/^\d{6}$/.test(trimmed))
        return 'Invalid CA MRN - must be a 6-digit numeric number.';
      break;
    case 'CS':
      // A or F prefix + 4–5 digits = 5–6 chars  e.g. A4017, A14017, F14098
      if (!/^[AF]\d{4,5}$/i.test(trimmed))
        return 'Invalid CS MRN - must be exactly 5-6 digit alphanumeric Character ';
      break;
    case 'CMA':
      // 4–5 pure digits  e.g. 4017, 14017
      if (!/^\d{4,5}$/.test(trimmed))
        return 'Invalid CMA MRN - must be exactly 4-5 digit numeric Number';
      break;
    case 'CFA':
      // 9 pure digits (Global Member ID)  e.g. 201337455
      if (!/^\d{9}$/.test(trimmed))
        return 'Invalid CFA Global (MRN) - must be exactly 9-digit numeric number.';
      break;
  }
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
    const err = validateFrn(data.frn);
    if (err) errors.frn = err;
  } else {
    const err = validateCin(data.cin);
    if (err) errors.cin = err;
  }

  return errors;
}

/** Validate Step 2 — Student / Semi-Qualified fields. */
export function validateStudentOrSemiQualifiedFields(data: AuthFormData): FieldErrors {
  const errors: FieldErrors = {};

  const courseError = validateCourseType(data.courseType);
  if (courseError) errors.courseType = courseError;

  // Pass courseType so the SRN validator applies the correct per-course regex.
  const srnError = validateSrn(data.srn, data.courseType);
  if (srnError) errors.srn = srnError;

  return errors;
}

/** Validate Step 2 — Qualified fields. */
export function validateQualifiedFields(data: AuthFormData): FieldErrors {
  const errors: FieldErrors = {};

  const courseError = validateCourseType(data.courseType);
  if (courseError) errors.courseType = courseError;

  // Pass courseType so the MRN validator applies the correct per-course regex.
  const mrnError = validateMrn(data.mrn, data.courseType);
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
    case 'RECRUITER': return validateRecruiterFields;
    case 'STUDENT': return validateStudentOrSemiQualifiedFields;
    case 'SEMI_QUALIFIED': return validateStudentOrSemiQualifiedFields;
    case 'QUALIFIED': return validateQualifiedFields;
    default: return null;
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
