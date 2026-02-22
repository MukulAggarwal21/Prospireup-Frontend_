/**
 * Freelance Module — Constants & Configuration
 * 
 * Centralizes all magic strings, labels, and configuration values.
 * No hardcoded values in components — everything reads from here.
 */

/** API Configuration — replace BASE_URL when real API is available */
export const API_CONFIG = Object.freeze({
    BASE_URL: '/api/v1',
    ENDPOINTS: {
        STATS: '/freelance/stats',
        OVERVIEW: '/freelance/overview',
        PIPELINE: '/freelance/pipeline',
        EXPENSES: '/freelance/expenses',
        MILESTONES: '/freelance/milestones',
        NOTIFICATIONS: '/freelance/notifications',
        APPLICATIONS: '/freelance/applications',
        ACTIVITIES: '/freelance/activities',
        PROJECTS: '/freelance/projects',
        EARNINGS: '/freelance/earnings',
    },
    DEFAULT_DELAY_MS: 400,
});

/** Navigation items for freelance sub-menu */
export const FREELANCE_NAV_ITEMS = [
    { key: 'post-work', label: 'Post a Work', path: '/dashboard/freelance/post-work' },
    { key: 'live-active', label: 'Live Active Work', path: '/dashboard/freelance/live-active' },
    { key: 'ongoing', label: 'On going Work', path: '/dashboard/freelance/ongoing' },
    { key: 'completed', label: 'Completed Work', path: '/dashboard/freelance/completed' },
];

/** Stat card labels */
export const STAT_LABELS = Object.freeze({
    POSTED_WORK: 'Posted Freelance Work',
    APPLICATIONS: 'Applications Received',
    ONGOING_WORK: 'Ongoing Freelance Work',
    TOTAL_HIRED: 'Total Hired',
});

/** Pipeline labels */
export const PIPELINE_LABELS = Object.freeze({
    TOTAL_CONTRACT: 'Total Contract Works',
    TOTAL_PAID: 'Total Paid Works',
    PENDING_APPROVAL: 'Pending Approval Works',
    PAYMENT_PENDING: 'Payment Pending Works',
});

/** Currency formatter */
export const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN')}`;
};

/** Date formatter */
export const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' };
    return d.toLocaleDateString('en-IN', options);
};

/** Chart months */
export const CHART_MONTHS = ['Jan', 'Feb', 'March', 'April', 'May', 'Jun', 'July', 'Aug'];

/** Color tokens for pipeline items */
export const PIPELINE_COLORS = Object.freeze({
    total_contract: { bg: '#EEF2FF', icon: '#6366F1', border: '#C7D2FE' },
    total_paid: { bg: '#FEF3C7', icon: '#F59E0B', border: '#FDE68A' },
    pending_approval: { bg: '#DBEAFE', icon: '#3B82F6', border: '#93C5FD' },
    payment_pending: { bg: '#F3F4F6', icon: '#6B7280', border: '#D1D5DB' },
});

/** Greeting based on time of day */
export const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
};
