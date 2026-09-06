/**
 * @file auth.service.ts
 * @description Typed HTTP client functions for all auth-related API endpoints.
 *
 * ─── BYPASS MODE ────────────────────────────────────────────────────────────
 * Set BYPASS_AUTH = true  → API calls are skipped; flow proceeds as if success.
 * Set BYPASS_AUTH = false → Real API calls are made to NEXT_PUBLIC_API_BASE_URL.
 *
 * When the backend is ready:
 *   1. Set BYPASS_AUTH = false
 *   2. Ensure NEXT_PUBLIC_API_BASE_URL is correct in .env
 *   That's it — no other changes required.
 * ────────────────────────────────────────────────────────────────────────────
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

/**
 * BYPASS_AUTH: when true, all API calls are skipped and stubbed responses are
 * returned so the UI flow can be developed and tested end-to-end without a
 * working backend. Flip to false when the backend is ready.
 */
const BYPASS_AUTH = true;

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? 'https://dev-api.prospireup.com';

// ─── Shared HTTP Helper ───────────────────────────────────────────────────────

/**
 * Generic POST helper. Throws a typed Error with the backend message on failure.
 */
async function apiPost<TPayload, TResponse>(
  path: string,
  payload: TPayload,
): Promise<TResponse> {
  const response = await fetch(`${BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    // Backend returns errors in various shapes; normalise to a single message.
    const message: string =
      data?.message ??
      data?.errors?.[0]?.msg ??
      `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return data as TResponse;
}

// ─── Stub Responses (used when BYPASS_AUTH === true) ─────────────────────────

const STUB_SIGNUP_RESPONSE: SignupApiResponse = {
  success: true,
  message: 'OTP sent to your email address.',
  timestamp: new Date().toISOString(),
};

const STUB_OTP_VERIFY_RESPONSE: OtpVerifyResponse = {
  success: true,
  message: 'Email verified successfully',
  data: {
    user: {
      id: 'stub-user-id',
      isEmailVerified: true,
      role: 'STUDENT', // overridden in hook based on selected role
    },
    accessToken: 'stub-access-token',
    refreshToken: 'stub-refresh-token',
  },
  timestamp: new Date().toISOString(),
};

const STUB_RESEND_OTP_RESPONSE: ResendOtpResponse = {
  success: true,
  message: 'OTP resent successfully. Please check your email.',
  timestamp: new Date().toISOString(),
};

const STUB_LOGIN_RESPONSE: LoginResponse = {
  success: true,
  message: 'Login successful',
  data: {
    user: {
      id: 'stub-user-id',
      firstName: 'User',
      lastName: '',
      email: '',
      role: 'STUDENT',
      isEmailVerified: true,
      isActive: true,
    },
    accessToken: 'stub-access-token',
    refreshToken: 'stub-refresh-token',
  },
  timestamp: new Date().toISOString(),
};

// ─── Signup Endpoints ─────────────────────────────────────────────────────────

export async function signupRecruiter(
  payload: RecruiterSignupPayload,
): Promise<SignupApiResponse> {
  if (BYPASS_AUTH) return STUB_SIGNUP_RESPONSE;
  return apiPost<RecruiterSignupPayload, SignupApiResponse>(
    '/api/v1/auth/signup/recruiter',
    payload,
  );
}

export async function signupStudent(
  payload: StudentSignupPayload,
): Promise<SignupApiResponse> {
  if (BYPASS_AUTH) return STUB_SIGNUP_RESPONSE;
  return apiPost<StudentSignupPayload, SignupApiResponse>(
    '/api/v1/auth/signup/student',
    payload,
  );
}

export async function signupSemiQualified(
  payload: SemiQualifiedSignupPayload,
): Promise<SignupApiResponse> {
  if (BYPASS_AUTH) return STUB_SIGNUP_RESPONSE;
  return apiPost<SemiQualifiedSignupPayload, SignupApiResponse>(
    '/api/v1/auth/signup/semi-qualified',
    payload,
  );
}

export async function signupQualified(
  payload: QualifiedSignupPayload,
): Promise<SignupApiResponse> {
  if (BYPASS_AUTH) return STUB_SIGNUP_RESPONSE;
  return apiPost<QualifiedSignupPayload, SignupApiResponse>(
    '/api/v1/auth/signup/qualified',
    payload,
  );
}

export async function signupPaidAssistant(
  payload: PaidAssistantSignupPayload,
): Promise<SignupApiResponse> {
  if (BYPASS_AUTH) return STUB_SIGNUP_RESPONSE;
  return apiPost<PaidAssistantSignupPayload, SignupApiResponse>(
    '/api/v1/auth/signup/paid-assistant',
    payload,
  );
}

// ─── OTP Endpoints ────────────────────────────────────────────────────────────

export async function verifyOtp(
  payload: OtpVerifyPayload,
): Promise<OtpVerifyResponse> {
  if (BYPASS_AUTH) return STUB_OTP_VERIFY_RESPONSE;
  return apiPost<OtpVerifyPayload, OtpVerifyResponse>(
    '/api/v1/auth/verify-otp',
    payload,
  );
}

export async function resendOtp(
  payload: ResendOtpPayload,
): Promise<ResendOtpResponse> {
  if (BYPASS_AUTH) return STUB_RESEND_OTP_RESPONSE;
  return apiPost<ResendOtpPayload, ResendOtpResponse>(
    '/api/v1/auth/resend-otp',
    payload,
  );
}

// ─── Login Endpoint ───────────────────────────────────────────────────────────

export async function login(payload: LoginPayload): Promise<LoginResponse> {
  if (BYPASS_AUTH) {
    // Merge the submitted email into stub so the session reflects it
    return {
      ...STUB_LOGIN_RESPONSE,
      data: {
        ...STUB_LOGIN_RESPONSE.data,
        user: { ...STUB_LOGIN_RESPONSE.data.user, email: payload.email },
      },
    };
  }
  return apiPost<LoginPayload, LoginResponse>('/api/v1/auth/login', payload);
}
