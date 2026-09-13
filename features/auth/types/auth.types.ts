/**
 * @file auth.types.ts
 * @description Centralised TypeScript type definitions for the entire auth flow.
 * These types mirror the backend API contracts exactly. Any backend change should
 * be reflected here first and consumed by validators, API layer, and components.
 */

// ─── Role Enums ────────────────────────────────────────────────────────────────

/** Backend-recognised user role values (uppercase, matches API enum). */
export type UserRole =
  | 'RECRUITER'
  | 'STUDENT'
  | 'SEMI_QUALIFIED'
  | 'QUALIFIED'
  | 'PAID_ASSISTANT';

/** Recruiter entity type — determines whether frn or cin is sent. */
export type EntityType = 'COMPANY' | 'CA_FIRM';

/** Course type applicable to student / semi-qualified / qualified. */
export type CourseType = 'CA' | 'CS' | 'CMA' | 'CFA';

// ─── Modal Flow State ──────────────────────────────────────────────────────────

/** Which mode the modal is currently in. */
export type AuthMode = 'signup' | 'login';

/**
 * Signup steps:
 *  COMMON       → step 1: firstName, lastName, email, password, role
 *  ROLE_FIELDS  → step 2: role-specific fields (not needed for PAID_ASSISTANT)
 *  OTP          → step 3: 6-digit OTP verification
 */
export type SignupStep = 'COMMON' | 'ROLE_FIELDS' | 'OTP';

// ─── Common Signup Fields ──────────────────────────────────────────────────────

export interface CommonSignupFields {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

// ─── Role-Specific Signup Payloads ─────────────────────────────────────────────

export interface RecruiterSignupPayload extends CommonSignupFields {
  entityType: EntityType;
  /** Present when entityType === 'CA_FIRM' */
  frn?: string;
  /** Present when entityType === 'COMPANY' */
  cin?: string;
}

export interface StudentSignupPayload extends CommonSignupFields {
  courseType: CourseType;
  srn: string;
}

export interface SemiQualifiedSignupPayload extends CommonSignupFields {
  courseType: CourseType;
  srn: string;
}

export interface QualifiedSignupPayload extends CommonSignupFields {
  courseType: CourseType;
  mrn: string;
}

/** Paid assistant only needs the common fields — no role-specific fields. */
export type PaidAssistantSignupPayload = CommonSignupFields;

/** Discriminated union of all possible signup payloads. */
export type SignupPayload =
  | RecruiterSignupPayload
  | StudentSignupPayload
  | SemiQualifiedSignupPayload
  | QualifiedSignupPayload
  | PaidAssistantSignupPayload;

// ─── OTP Payloads ──────────────────────────────────────────────────────────────

export interface OtpVerifyPayload {
  email: string;
  /** 6-digit numeric string */
  otp: string;
}

export interface ResendOtpPayload {
  email: string;
}

// ─── Login Payload ─────────────────────────────────────────────────────────────

export interface LoginPayload {
  email: string;
  password: string;
}

// ─── API Response Shapes ───────────────────────────────────────────────────────

/** Generic success wrapper returned by signup endpoints. */
export interface SignupApiResponse {
  success: boolean;
  message: string;
  timestamp: string;
}

/** User object returned inside OTP verify and login responses. */
export interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  isEmailVerified: boolean;
  isActive: boolean;
}

/** Minimal user shape returned by /verify-otp (subset of full user). */
export interface OtpVerifyUser {
  id: string;
  isEmailVerified: boolean;
  role: UserRole;
}

export interface OtpVerifyResponse {
  success: boolean;
  message: string;
  data: {
    user: OtpVerifyUser;
    accessToken: string;
    refreshToken: string;
  };
  timestamp: string;
}

export interface ResendOtpResponse {
  success: boolean;
  message: string;
  timestamp: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
    accessToken: string;
    refreshToken: string;
  };
  timestamp: string;
}

// ─── Auth Session (stored in provider) ────────────────────────────────────────

/** Persisted session object stored in localStorage & auth context. */
export interface AuthSession {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
}

// ─── Internal Form State ───────────────────────────────────────────────────────

/**
 * The single unified form-data shape held in useAuthFlow.
 * Optional fields are populated only when relevant to the selected role.
 */
export interface AuthFormData {
  // Common fields
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: UserRole | '';
  // Recruiter-specific
  entityType: EntityType;
  frn: string;
  cin: string;
  // Student / Semi-Qualified / Qualified
  courseType: CourseType | '';
  srn: string;
  mrn: string;
}

/** Map of field name → validation error message (empty string = no error). */
export type FieldErrors = Partial<Record<keyof AuthFormData | 'otp', string>>;
