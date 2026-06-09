/**
 * Job Service — Mock API Layer
 *
 * Architecture: All data flows through this service.
 * To connect real APIs, simply replace the mock implementations
 * with actual fetch/axios calls. No UI code changes required.
 *
 * Features:
 * - Simulated network delay for realistic UX
 * - Proper async/await patterns
 * - Clean response format { success, data, meta }
 */

import { JOB_API_CONFIG } from '@/constants/job.constants';

// ─── TypeScript Interfaces ──────────────────────────────────

interface OverviewParams {
    sortBy?: string;
    page?: number;
    limit?: number;
}

interface ChartParams {
    timeframe?: string;
}

interface InterviewParams {
    date?: string;
}

// ─── Simulated network delay ────────────────────────────────
const delay = (ms: number = JOB_API_CONFIG.DEFAULT_DELAY_MS) =>
    new Promise((resolve) => setTimeout(resolve, ms));

// ─── Mock Data Store ────────────────────────────────────────

const JOB_STATS = {
    totalActiveJobs: 1251,
    applicationsReceived: 43,
    interviewsSchedule: 162,
    totalHired: 5,
};

const JOB_OVERVIEW_ITEMS = [
    { id: 'jo_001', title: 'Audit', subtitle: 'Expiry Audit', pay: 12000 },
    { id: 'jo_002', title: 'Audit', subtitle: 'Expiry Audit', pay: 12000 },
    { id: 'jo_003', title: 'Audit', subtitle: 'Expiry Audit', pay: 12000 },
];

const JOB_APPLICATION_CHART: Record<string, { month: string; count: number }[]> = {
    monthly: [
        { month: 'Jan', count: 20 },
        { month: 'Feb', count: 35 },
        { month: 'March', count: 25 },
        { month: 'April', count: 45 },
        { month: 'May', count: 60 },
        { month: 'Jun', count: 50 },
        { month: 'July', count: 75 },
    ],
};

const JOB_PIPELINE_ITEMS = [
    {
        id: 'jp_001',
        status: 'total_application',
        label: 'Total Job Application',
        count: 155,
        sublabel: '155 Job Application',
        iconType: 'application' as const,
    },
    {
        id: 'jp_002',
        status: 'shortlisted',
        label: 'Shortlisted',
        count: 44,
        sublabel: '44 Candidates Shortlisted',
        iconType: 'shortlisted' as const,
    },
    {
        id: 'jp_003',
        status: 'under_review',
        label: 'Candidates Under Review',
        count: 128,
        sublabel: '128 Candidates Under Review',
        iconType: 'review' as const,
    },
    {
        id: 'jp_004',
        status: 'rejected',
        label: 'Rejected Candidate',
        count: 12,
        sublabel: '12 Candidates Rejected Offers',
        iconType: 'rejected' as const,
    },
];

const JOB_INTERVIEWS = [
    {
        id: 'ji_001',
        candidateName: 'Jolie Jolie',
        date: '12th December,2025',
        time: '9:00 - 9:30 AM (UTC)',
        pay: 12000,
        location: 'Online',
        platform: 'Google Meet',
        tags: ['Taxation'],
    },
    {
        id: 'ji_002',
        candidateName: 'Jolie Jolie',
        date: '13th December,2025',
        time: '9:00 - 9:30 AM (UTC)',
        pay: 12000,
        location: 'Online',
        platform: 'Google Meet',
        tags: ['Taxation'],
    },
];

const JOB_NOTIFICATIONS = [
    { id: 'jn_001', name: 'Rahul', message: 'have a Message for You', time: '59 minutes ago' },
    { id: 'jn_002', name: 'Shub', message: 'have a Message for You', time: '59 minutes ago' },
    { id: 'jn_003', name: 'Sid', message: 'have a Message for You', time: '59 minutes ago' },
    { id: 'jn_004', name: 'New user', message: 'registered.', time: '59 minutes ago' },
];

const JOB_SNAPSHOT = [
    { id: 'js_001', message: 'Low Candidate on Taxtion', time: '59 minutes ago' },
    { id: 'js_002', message: 'Low Candidate on Taxtion', time: '59 minutes ago' },
    { id: 'js_003', message: 'Low Candidate on Taxtion', time: '59 minutes ago' },
    { id: 'js_004', message: 'Low Candidate on Taxtion', time: '59 minutes ago' },
];

const JOB_RECENT_APPLICATIONS = [
    { id: 'jra_001', name: 'Vijay', message: 'Applied for a taxation...', time: '59 minutes ago' },
    { id: 'jra_002', name: 'Vijay', message: 'has sent an applicatio...', time: '45 minutes ago' },
    { id: 'jra_003', name: 'Vijay', message: 'has sent an applicatio...', time: '30 minutes ago' },
    { id: 'jra_004', name: 'Vijay', message: 'has sent an applicatio...', time: '15 minutes ago' },
    { id: 'jra_005', name: 'Vijay', message: 'has sent an applicatio...', time: '5 minutes ago' },
];

// ─── API Methods ────────────────────────────────────────────

/**
 * Fetch job dashboard stats
 */
export const fetchJobStats = async () => {
    await delay(350);
    return { success: true, data: { ...JOB_STATS } };
};

/**
 * Fetch job overview list with sorting
 */
export const fetchJobOverview = async (params: OverviewParams = {}) => {
    await delay(300);
    const { sortBy = 'newest', page = 1, limit = 10 } = params;
    const items = [...JOB_OVERVIEW_ITEMS];

    return {
        success: true,
        data: items,
        meta: { page, limit, total: items.length, sortBy },
    };
};

/**
 * Fetch job application chart data
 */
export const fetchJobApplicationChart = async (params: ChartParams = {}) => {
    await delay(300);
    const { timeframe = 'monthly' } = params;
    return {
        success: true,
        data: JOB_APPLICATION_CHART[timeframe] || JOB_APPLICATION_CHART.monthly,
        meta: { timeframe },
    };
};

/**
 * Fetch application pipeline data
 */
export const fetchJobPipeline = async () => {
    await delay(250);
    return { success: true, data: [...JOB_PIPELINE_ITEMS] };
};

/**
 * Fetch interview schedule data
 */
export const fetchJobInterviews = async (params: InterviewParams = {}) => {
    await delay(300);
    return { success: true, data: [...JOB_INTERVIEWS] };
};

/**
 * Fetch right sidebar notifications (job-specific)
 */
export const fetchJobNotifications = async () => {
    await delay(200);
    return { success: true, data: [...JOB_NOTIFICATIONS] };
};

/**
 * Fetch job snapshot data
 */
export const fetchJobSnapshot = async () => {
    await delay(200);
    return { success: true, data: [...JOB_SNAPSHOT] };
};

/**
 * Fetch recent applications for right sidebar
 */
export const fetchJobRecentApplications = async () => {
    await delay(200);
    return { success: true, data: [...JOB_RECENT_APPLICATIONS] };
};
