/**
 * @file auth.service.ts
 * @description Production-grade HTTP client for all auth-related API endpoints.
 *
 * Responsibilities:
 *   - Provides a strongly-typed, shared `apiPost` helper for all POST requests.
 *   - Normalises backend error responses into a single thrown `Error` instance.
 *   - Exports one dedicated function per auth endpoint, each with explicit
 *     payload and response types derived from the canonical auth.types contract.
 *
 * Environment:
 *   - Requires NEXT_PUBLIC_API_BASE_URL to be set in .env
 *   - No fallback URL is provided intentionally — a missing base URL should
 *     surface immediately in development rather than silently hitting a wrong host.
 */

import type {
  LoginPayload,
  LoginResponse,
  OtpVerifyPayload,
  OtpVerifyResponse,
  PaidAssistantSignupPayload,
  QualifiedSignupPayload,
  RecruiterSignupPayload,
  ResendOtpPayload,
  ResendOtpResponse,
  SemiQualifiedSignupPayload,
  SignupApiResponse,
  StudentSignupPayload,
} from '@/features/auth/types/auth.types';

// ─── Configuration ────────────────────────────────────────────────────────────

if (!process.env.NEXT_PUBLIC_API_BASE_URL) {
  console.error(
    '[auth.service] NEXT_PUBLIC_API_BASE_URL is not defined. ' +
      'Set it in your .env file before starting the server.',
  );
}

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL!;

// ─── Shared HTTP Helper ───────────────────────────────────────────────────────

/**
 * Generic typed POST helper.
 *
 * On a non-OK HTTP status, normalises the backend error into a thrown `Error`
 * whose message can be surfaced directly to the user via toast.
 *
 * Backend error shapes handled:
 *   { message: string }           — standard error envelope
 *   { errors: [{ msg: string }] } — express-validator array format
 *   Anything else                 — falls back to HTTP status message
 */
async function apiPost<TPayload, TResponse>(
  path: string,
  payload: TPayload,
): Promise<TResponse> {
  let response: Response;

  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch (networkError: unknown) {
    // Network-level failure (no internet, CORS preflight blocked, DNS failure, etc.)
    throw new Error(
      'Unable to reach the server. Please check your connection and try again.',
    );
  }

  // Attempt to parse JSON; fall back to an empty object so property access below is safe.
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    // Prefer the most-specific error first:
    //   data.errors[0].msg  — field-level message from express-validator
    //   data.message        — generic envelope message (e.g. "Validation failed")
    //   fallback            — HTTP status
    const message: string =
      data?.errors?.[0]?.msg ??
      data?.message ??
      `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return data as TResponse;
}

// ─── Signup Endpoints ─────────────────────────────────────────────────────────

export async function signupRecruiter(
  payload: RecruiterSignupPayload,
): Promise<SignupApiResponse> {
  return apiPost<RecruiterSignupPayload, SignupApiResponse>(
    '/api/v1/auth/signup/recruiter',
    payload,
  );
}

export async function signupStudent(
  payload: StudentSignupPayload,
): Promise<SignupApiResponse> {
  return apiPost<StudentSignupPayload, SignupApiResponse>(
    '/api/v1/auth/signup/student',
    payload,
  );
}

export async function signupSemiQualified(
  payload: SemiQualifiedSignupPayload,
): Promise<SignupApiResponse> {
  return apiPost<SemiQualifiedSignupPayload, SignupApiResponse>(
    '/api/v1/auth/signup/semi-qualified',
    payload,
  );
}

export async function signupQualified(
  payload: QualifiedSignupPayload,
): Promise<SignupApiResponse> {
  return apiPost<QualifiedSignupPayload, SignupApiResponse>(
    '/api/v1/auth/signup/qualified',
    payload,
  );
}

export async function signupPaidAssistant(
  payload: PaidAssistantSignupPayload,
): Promise<SignupApiResponse> {
  return apiPost<PaidAssistantSignupPayload, SignupApiResponse>(
    '/api/v1/auth/signup/paid-assistant',
    payload,
  );
}

// ─── OTP Endpoints ────────────────────────────────────────────────────────────

export async function verifyOtp(
  payload: OtpVerifyPayload,
): Promise<OtpVerifyResponse> {
  return apiPost<OtpVerifyPayload, OtpVerifyResponse>(
    '/api/v1/auth/verify-otp',
    payload,
  );
}

export async function resendOtp(
  payload: ResendOtpPayload,
): Promise<ResendOtpResponse> {
  return apiPost<ResendOtpPayload, ResendOtpResponse>(
    '/api/v1/auth/resend-otp',
    payload,
  );
}

// ─── Login Endpoint ───────────────────────────────────────────────────────────

export async function login(payload: LoginPayload): Promise<LoginResponse> {
  return apiPost<LoginPayload, LoginResponse>('/api/v1/auth/login', payload);
}
