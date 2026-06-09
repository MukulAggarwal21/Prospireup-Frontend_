/**
 * Job Module — Constants & Configuration
 *
 * Centralizes all magic strings, labels, and configuration values for the Job section.
 * No hardcoded values in components — everything reads from here.
 */

/** API Configuration — replace BASE_URL when real API is available */
export const JOB_API_CONFIG = Object.freeze({
    BASE_URL: '/api/v1',
    ENDPOINTS: {
        STATS: '/job/stats',
        OVERVIEW: '/job/overview',
        APPLICATION_CHART: '/job/application-chart',
        PIPELINE: '/job/pipeline',
        INTERVIEWS: '/job/interviews',
        NOTIFICATIONS: '/job/notifications',
        JOB_SNAPSHOT: '/job/snapshot',
        RECENT_APPLICATIONS: '/job/recent-applications',
    },
    DEFAULT_DELAY_MS: 400,
});

/** Navigation items for job sub-menu in sidebar */
export const JOB_NAV_ITEMS = [
    { key: 'post-job', label: 'Post a Job', path: '/dashboard/job/post-job' },
    { key: 'active-jobs', label: 'View Active Jobs', path: '/dashboard/job/active-jobs' },
    { key: 'past-jobs', label: 'Past Jobs', path: '/dashboard/job/past-jobs' },
];

/** Stat card labels */
export const JOB_STAT_LABELS = Object.freeze({
    TOTAL_ACTIVE_JOBS: 'Total Active Jobs',
    APPLICATIONS_RECEIVED: 'Applications Received',
    INTERVIEWS_SCHEDULE: 'Interviews Schedule',
    TOTAL_HIRED: 'Total Hired',
});

/** Pipeline labels */
export const JOB_PIPELINE_LABELS = Object.freeze({
    TOTAL_APPLICATION: 'Total Job Application',
    SHORTLISTED: 'Shortlisted',
    UNDER_REVIEW: 'Candidates Under Review',
    REJECTED: 'Rejected Candidate',
});

/** Pipeline color tokens */
export const JOB_PIPELINE_COLORS = Object.freeze({
    total_application: { bg: '#EEF2FF', icon: '#6366F1', border: '#C7D2FE' },
    shortlisted: { bg: '#FEF3C7', icon: '#F59E0B', border: '#FDE68A' },
    under_review: { bg: '#D1FAE5', icon: '#10B981', border: '#6EE7B7' },
    rejected: { bg: '#FEE2E2', icon: '#EF4444', border: '#FCA5A5' },
});

/** Chart months */
export const JOB_CHART_MONTHS = ['Jan', 'Feb', 'March', 'April', 'May', 'Jun', 'July'];
