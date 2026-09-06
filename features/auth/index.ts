/**
 * @file index.ts
 * @description Public API for the auth feature module.
 * Import from here instead of digging into subfolders.
 */

// Components
export { default as LoginSignupModal } from '@/features/auth/components/LoginSignupModal';
export { LoginForm }                   from '@/features/auth/components/LoginForm';

// Step components (exported for potential reuse / testing)
export { StepCommonFields }       from '@/features/auth/components/steps/StepCommonFields';
export { StepRecruiterFields }    from '@/features/auth/components/steps/StepRecruiterFields';
export { StepStudentFields }      from '@/features/auth/components/steps/StepStudentFields';
export { StepQualifiedFields }    from '@/features/auth/components/steps/StepQualifiedFields';
export { StepOtpVerification }    from '@/features/auth/components/steps/StepOtpVerification';

// Hook
export { useAuthFlow }            from '@/features/auth/hooks/useAuthFlow';

// Types
export type {
  UserRole,
  EntityType,
  CourseType,
  AuthMode,
  SignupStep,
  AuthFormData,
  AuthUser,
  AuthSession,
  FieldErrors,
  LoginPayload,
  LoginResponse,
  OtpVerifyPayload,
  OtpVerifyResponse,
} from '@/features/auth/types/auth.types';

// Constants
export {
  ROLE_OPTIONS,
  ENTITY_TYPE_OPTIONS,
  COURSE_TYPE_OPTIONS,
  ROLE_SIGNUP_ENDPOINT,
  ROLES_WITH_ROLE_FIELDS_STEP,
  ROLE_DASHBOARD_PATH,
  MAX_OTP_ATTEMPTS,
  OTP_LENGTH,
} from '@/features/auth/constants/auth.constants';

// Validators (for use in tests or other features)
export {
  validateFirstName,
  validateLastName,
  validateEmail,
  validatePassword,
  validateOtp,
  validateCommonFields,
  validateLoginFields,
} from '@/features/auth/lib/auth.validators';
