/**
 * @file auth.api.ts
 * @description Feature-level re-export of auth service functions.
 * Keeps the auth feature self-contained — import from here within the feature,
 * and from @/lib/services/auth.service for cross-feature usage.
 */
export {
  signupRecruiter,
  signupStudent,
  signupSemiQualified,
  signupQualified,
  signupPaidAssistant,
  verifyOtp,
  resendOtp,
  login,
} from '@/lib/services/auth.service';
