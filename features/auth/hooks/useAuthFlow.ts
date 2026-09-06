/**
 * @file useAuthFlow.ts
 * @description Central state-machine hook that drives the entire auth modal.
 *
 * Flow:
 *  signup → COMMON → (ROLE_FIELDS if needed) → OTP → dashboard
 *  login  → LoginForm → dashboard
 *
 * All form state, field errors, loading, and step transitions live here.
 * Step components only receive what they need via explicit props.
 */

'use client';

import { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';

import {
  validateCommonFields,
  validateOtp,
  getRoleFieldsValidator,
  validateLoginFields,
} from '@/features/auth/lib/auth.validators';
import {
  signupRecruiter,
  signupStudent,
  signupSemiQualified,
  signupQualified,
  signupPaidAssistant,
  verifyOtp,
  resendOtp,
  login,
} from '@/features/auth/api/auth.api';
import {
  ROLES_WITH_ROLE_FIELDS_STEP,
  ROLE_DASHBOARD_PATH,
  MAX_OTP_ATTEMPTS,
  OTP_LENGTH,
} from '@/features/auth/constants/auth.constants';
import type {
  AuthFormData,
  AuthMode,
  FieldErrors,
  SignupStep,
  UserRole,
} from '@/features/auth/types/auth.types';
import { useToast } from '@/providers/toast-provider';
import { useAuth } from '@/providers/auth-provider';

// ─── Initial State ─────────────────────────────────────────────────────────────

const INITIAL_FORM_DATA: AuthFormData = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  role: '',
  entityType: 'COMPANY',
  frn: '',
  cin: '',
  courseType: '',
  srn: '',
  mrn: '',
};

// ─── Hook Return Type ──────────────────────────────────────────────────────────

export interface UseAuthFlowReturn {
  // Mode
  mode: AuthMode;
  setMode: (mode: AuthMode) => void;

  // Signup step
  signupStep: SignupStep;

  // Form state
  formData: AuthFormData;
  handleChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => void;

  // OTP state
  otpDigits: string[];
  handleOtpChange: (index: number, value: string) => void;
  otpAttemptsLeft: number;

  // Errors
  fieldErrors: FieldErrors;
  loginErrors: { email?: string; password?: string };

  // Loading
  isLoading: boolean;

  // Handlers
  handleCommonFieldsNext: () => void;
  handleRoleFieldsNext: () => Promise<void>;
  handleOtpSubmit: () => Promise<void>;
  handleResendOtp: () => Promise<void>;
  handleLoginSubmit: (email: string, password: string) => Promise<void>;
  goBack: () => void;
  resetFlow: () => void;
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useAuthFlow(): UseAuthFlowReturn {
  const router = useRouter();
  const { addToast } = useToast();
  const { setAuthSession } = useAuth();

  const [mode, setModeState] = useState<AuthMode>('signup');
  const [signupStep, setSignupStep] = useState<SignupStep>('COMMON');
  const [formData, setFormData] = useState<AuthFormData>(INITIAL_FORM_DATA);
  const [otpDigits, setOtpDigits] = useState<string[]>(
    Array(OTP_LENGTH).fill(''),
  );
  const [otpAttemptsLeft, setOtpAttemptsLeft] = useState(MAX_OTP_ATTEMPTS);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [loginErrors, setLoginErrors] = useState<{ email?: string; password?: string }>({});
  const [isLoading, setIsLoading] = useState(false);

  // ── Utilities ────────────────────────────────────────────────────────────────

  const setMode = useCallback((m: AuthMode) => {
    setModeState(m);
    setFieldErrors({});
    setLoginErrors({});
  }, []);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
      // Clear the specific field error on user input
      setFieldErrors((prev) => {
        if (!prev[name as keyof FieldErrors]) return prev;
        const next = { ...prev };
        delete next[name as keyof FieldErrors];
        return next;
      });
    },
    [],
  );

  const handleOtpChange = useCallback((index: number, value: string) => {
    // Accept digits only, single character
    if (value && !/^\d$/.test(value)) return;
    setOtpDigits((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
    // Clear OTP error when typing
    setFieldErrors((prev) => {
      if (!prev.otp) return prev;
      const next = { ...prev };
      delete next.otp;
      return next;
    });
    // Auto-advance focus
    if (value && index < OTP_LENGTH - 1) {
      const nextEl = document.getElementById(`otp-input-${index + 1}`);
      nextEl?.focus();
    }
  }, []);

  const resetFlow = useCallback(() => {
    setModeState('signup');
    setSignupStep('COMMON');
    setFormData(INITIAL_FORM_DATA);
    setOtpDigits(Array(OTP_LENGTH).fill(''));
    setOtpAttemptsLeft(MAX_OTP_ATTEMPTS);
    setFieldErrors({});
    setLoginErrors({});
    setIsLoading(false);
  }, []);

  const navigateToDashboard = useCallback(
    (role: UserRole) => {
      const path = ROLE_DASHBOARD_PATH[role];
      router.push(path);
    },
    [router],
  );

  // ── Step 1: Common Fields ────────────────────────────────────────────────────

  const handleCommonFieldsNext = useCallback(() => {
    const errors = validateCommonFields(formData);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});

    const role = formData.role as UserRole;
    if (ROLES_WITH_ROLE_FIELDS_STEP.has(role)) {
      setSignupStep('ROLE_FIELDS');
    } else {
      // PAID_ASSISTANT — skip role fields, go straight to send OTP
      handlePaidAssistantSignup(formData);
    }
  }, [formData]);

  // ── Internal: Paid Assistant signup (no step 2) ───────────────────────────

  const handlePaidAssistantSignup = useCallback(
    async (data: AuthFormData) => {
      try {
        setIsLoading(true);
        await signupPaidAssistant({
          firstName: data.firstName.trim(),
          lastName: data.lastName.trim(),
          email: data.email.trim(),
          password: data.password,
        });
        addToast('Verification code sent to your email.', 'success');
        setSignupStep('OTP');
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : 'Signup failed. Please try again.';
        addToast(message, 'error');
      } finally {
        setIsLoading(false);
      }
    },
    [addToast],
  );

  // ── Step 2: Role-Specific Fields ─────────────────────────────────────────────

  const handleRoleFieldsNext = useCallback(async () => {
    const role = formData.role as UserRole;
    const validator = getRoleFieldsValidator(role);
    if (validator) {
      const errors = validator(formData);
      if (Object.keys(errors).length > 0) {
        setFieldErrors(errors);
        return;
      }
    }
    setFieldErrors({});

    try {
      setIsLoading(true);

      if (role === 'RECRUITER') {
        const payload =
          formData.entityType === 'CA_FIRM'
            ? {
                firstName: formData.firstName.trim(),
                lastName: formData.lastName.trim(),
                email: formData.email.trim(),
                password: formData.password,
                entityType: formData.entityType,
                frn: formData.frn.trim().toUpperCase(),
              }
            : {
                firstName: formData.firstName.trim(),
                lastName: formData.lastName.trim(),
                email: formData.email.trim(),
                password: formData.password,
                entityType: formData.entityType,
                cin: formData.cin.trim().toUpperCase(),
              };
        await signupRecruiter(payload);
      } else if (role === 'STUDENT') {
        await signupStudent({
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.email.trim(),
          password: formData.password,
          courseType: formData.courseType as 'CA' | 'CS' | 'CMA',
          srn: formData.srn.trim().toUpperCase(),
        });
      } else if (role === 'SEMI_QUALIFIED') {
        await signupSemiQualified({
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.email.trim(),
          password: formData.password,
          courseType: formData.courseType as 'CA' | 'CS' | 'CMA',
          srn: formData.srn.trim().toUpperCase(),
        });
      } else if (role === 'QUALIFIED') {
        await signupQualified({
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.email.trim(),
          password: formData.password,
          courseType: formData.courseType as 'CA' | 'CS' | 'CMA',
          mrn: formData.mrn.trim().toUpperCase(),
        });
      }

      addToast('Verification code sent to your email.', 'success');
      setSignupStep('OTP');
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Signup failed. Please try again.';
      addToast(message, 'error');
    } finally {
      setIsLoading(false);
    }
  }, [formData, addToast]);

  // ── Step 3: OTP Verification ─────────────────────────────────────────────────

  const handleOtpSubmit = useCallback(async () => {
    const otpError = validateOtp(otpDigits);
    if (otpError) {
      setFieldErrors((prev) => ({ ...prev, otp: otpError }));
      return;
    }

    if (otpAttemptsLeft <= 0) {
      addToast('Maximum attempts reached. Please request a new OTP.', 'error');
      return;
    }

    try {
      setIsLoading(true);
      const response = await verifyOtp({
        email: formData.email.trim(),
        otp: otpDigits.join(''),
      });

      // Build session from verify response; role comes from our form since
      // /verify-otp returns only a minimal user object.
      const role = formData.role as UserRole;
      setAuthSession(
        {
          id: response.data.user.id,
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.email.trim(),
          role,
          isEmailVerified: true,
          isActive: true,
        },
        response.data.accessToken,
        response.data.refreshToken,
      );

      addToast('Email verified! Welcome to ProspireUp.', 'success');
      navigateToDashboard(role);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'OTP verification failed.';
      const newAttemptsLeft = otpAttemptsLeft - 1;
      setOtpAttemptsLeft(newAttemptsLeft);
      setFieldErrors((prev) => ({ ...prev, otp: message }));
      if (newAttemptsLeft <= 0) {
        addToast('Maximum OTP attempts reached. Request a new OTP.', 'error');
      }
    } finally {
      setIsLoading(false);
    }
  }, [otpDigits, otpAttemptsLeft, formData, addToast, setAuthSession, navigateToDashboard]);

  // ── Resend OTP ────────────────────────────────────────────────────────────────

  const handleResendOtp = useCallback(async () => {
    try {
      setIsLoading(true);
      await resendOtp({ email: formData.email.trim() });
      // Reset attempt counter on resend
      setOtpAttemptsLeft(MAX_OTP_ATTEMPTS);
      setOtpDigits(Array(OTP_LENGTH).fill(''));
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next.otp;
        return next;
      });
      addToast('A new verification code has been sent to your email.', 'success');
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to resend OTP.';
      addToast(message, 'error');
    } finally {
      setIsLoading(false);
    }
  }, [formData.email, addToast]);

  // ── Login ─────────────────────────────────────────────────────────────────────

  const handleLoginSubmit = useCallback(
    async (email: string, password: string) => {
      const errors = validateLoginFields(email, password);
      if (Object.keys(errors).length > 0) {
        setLoginErrors(errors);
        return;
      }
      setLoginErrors({});

      try {
        setIsLoading(true);
        const response = await login({ email: email.trim(), password });

        setAuthSession(
          response.data.user,
          response.data.accessToken,
          response.data.refreshToken,
        );

        addToast('Welcome back!', 'success');
        navigateToDashboard(response.data.user.role);
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : 'Login failed. Please try again.';
        addToast(message, 'error');
      } finally {
        setIsLoading(false);
      }
    },
    [addToast, setAuthSession, navigateToDashboard],
  );

  // ── Go Back ───────────────────────────────────────────────────────────────────

  const goBack = useCallback(() => {
    if (signupStep === 'ROLE_FIELDS') {
      setSignupStep('COMMON');
      setFieldErrors({});
    } else if (signupStep === 'OTP') {
      const role = formData.role as UserRole;
      setSignupStep(ROLES_WITH_ROLE_FIELDS_STEP.has(role) ? 'ROLE_FIELDS' : 'COMMON');
      setFieldErrors({});
    }
  }, [signupStep, formData.role]);

  return {
    mode,
    setMode,
    signupStep,
    formData,
    handleChange,
    otpDigits,
    handleOtpChange,
    otpAttemptsLeft,
    fieldErrors,
    loginErrors,
    isLoading,
    handleCommonFieldsNext,
    handleRoleFieldsNext,
    handleOtpSubmit,
    handleResendOtp,
    handleLoginSubmit,
    goBack,
    resetFlow,
  };
}
