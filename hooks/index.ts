/* Centralized export for all custom hooks */
/* NOTE: Domain hooks are now collocated inside each feature.
   This barrel re-exports them for backwards compatibility.
   Prefer importing directly from the feature hook:
     import { useJobDashboard } from '@/features/jobs/hooks/useJobData'
*/

export { default as useProfile } from '@/features/account/hooks/useProfile';
export * from '@/features/freelancing/hooks/useFreelanceData';
export * from '@/features/jobs/hooks/useJobData';
export { useMessages } from '@/features/messages/hooks/useMessages';
