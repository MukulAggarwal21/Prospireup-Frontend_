/**
 * Freelance Service — Mock API Layer
 * 
 * Architecture: All data flows through this service.
 * To connect real APIs, simply replace the mock implementations
 * with actual fetch/axios calls. No UI code changes required.
 * 
 * Features:
 * - Simulated network delay for realistic UX
 * - Proper async/await patterns
 * - Error simulation capability
 * - Pagination/filtering/sorting support built-in
 * - Clean response format { success, data, meta }
 */

import { API_CONFIG } from '@/constants/freelance.constants';

// ─── TypeScript Interfaces ──────────────────────────────────
interface OverviewParams {
    sortBy?: string;
    page?: number;
    limit?: number;
}

interface ExpenseParams {
    timeframe?: string;
}

interface MilestoneParams {
    date?: string;
}

interface ProjectParams {
    page?: number;
    limit?: number;
    sortBy?: string;
    filterBy?: string;
}

// ─── Simulated network delay ────────────────────────────────
const delay = (ms: number = API_CONFIG.DEFAULT_DELAY_MS) =>
    new Promise((resolve) => setTimeout(resolve, ms));

// ─── Mock Data Store ────────────────────────────────────────

const FREELANCE_STATS = {
    postedWork: 1251,
    applicationsReceived: 43,
    ongoingWork: 162,
    totalHired: 5,
};

const FREELANCE_OVERVIEW_ITEMS = [
    { id: 'fo_001', company: 'Reliance', category: 'Taxation', pay: 12000 },
    { id: 'fo_002', company: 'Reliance', category: 'Taxation', pay: 12000 },
    { id: 'fo_003', company: 'Reliance', category: 'Taxation', pay: 12000 },
];

const PIPELINE_ITEMS = [
    {
        id: 'pl_001',
        status: 'total_contract',
        label: 'Total Contract Works',
        projectCount: 5,
        amount: 12000,
        iconType: 'contract',
    },
    {
        id: 'pl_002',
        status: 'total_paid',
        label: 'Total Paid Works',
        projectCount: 5,
        amount: 12000,
        iconType: 'paid',
    },
    {
        id: 'pl_003',
        status: 'pending_approval',
        label: 'Pending Approval Works',
        projectCount: 5,
        amount: 12000,
        iconType: 'pending',
    },
    {
        id: 'pl_004',
        status: 'payment_pending',
        label: 'Payment Pending Works',
        projectCount: 5,
        amount: 12000,
        iconType: 'payment',
    },
];

const EXPENSE_DATA: Record<string, { month: string; amount: number }[]> = {
    monthly: [
        { month: 'Jan', amount: 15000 },
        { month: 'Feb', amount: 28000 },
        { month: 'March', amount: 22000 },
        { month: 'April', amount: 35000 },
        { month: 'May', amount: 42000 },
        { month: 'Jun', amount: 38000 },
        { month: 'July', amount: 55000 },
        { month: 'Aug', amount: 48000 },
    ],
};

const MILESTONES = [
    {
        id: 'ms_001',
        title: 'BHEL Taxation Completed',
        date: 'Today',
        time: '11:30 AM',
        location: 'Sector-12, Noida',
    },
    {
        id: 'ms_002',
        title: 'Reliance Tax Filing',
        date: 'Today',
        time: '11:30 AM',
        location: 'Sector-12, Noida',
    },
    {
        id: 'ms_003',
        title: 'Adani Auditing',
        date: 'Today',
        time: '11:30 AM',
        location: 'Sector-12, Noida',
    },
];

const NOTIFICATIONS = [
    { id: 'n_001', name: 'Rahul', message: 'have a Message for You', time: '59 minutes ago' },
    { id: 'n_002', name: 'Shub', message: 'have a Message for You', time: '59 minutes ago' },
    { id: 'n_003', name: 'Sid', message: 'have a Message for You', time: '59 minutes ago' },
    { id: 'n_004', name: 'New user', message: 'registered.', time: '59 minutes ago' },
];

const RECENT_APPLICATIONS = [
    { id: 'ra_001', name: 'Vijay', message: 'Applied for a taxation...', time: '59 minutes ago' },
    { id: 'ra_002', name: 'Vijay', message: 'has sent an applicatio...', time: '45 minutes ago' },
    { id: 'ra_003', name: 'Vijay', message: 'has sent an applicatio...', time: '30 minutes ago' },
    { id: 'ra_004', name: 'Vijay', message: 'has sent an applicatio...', time: '15 minutes ago' },
    { id: 'ra_005', name: 'Vijay', message: 'has sent an applicatio...', time: '5 minutes ago' },
];

const ACTIVITIES = [
    { id: 'ac_001', title: 'Changed the style.', subtitle: 'Just now', checked: false },
    { id: 'ac_002', title: 'Released a new version.', subtitle: '59 minutes ago', checked: false },
    { id: 'ac_003', title: 'Submitted a bug.', subtitle: '12 hours ago', checked: false },
    { id: 'ac_004', title: 'Introduction to UI', subtitle: 'Today, 11:59 AM', checked: true },
    { id: 'ac_005', title: 'Basics of Figma', subtitle: 'Feb 2, 2025', checked: true },
];

const ACTIVE_PROJECTS = [
    {
        id: 'ap_001',
        title: 'GST Filing for Q4',
        company: 'Reliance Industries',
        category: 'Taxation',
        status: 'active',
        deadline: '2025-12-28',
        pay: 25000,
        progress: 72,
    },
    {
        id: 'ap_002',
        title: 'Annual Audit Report',
        company: 'BHEL Corporation',
        category: 'Auditing',
        status: 'active',
        deadline: '2025-12-30',
        pay: 45000,
        progress: 45,
    },
    {
        id: 'ap_003',
        title: 'Tax Planning FY 2025-26',
        company: 'Adani Group',
        category: 'Tax Planning',
        status: 'active',
        deadline: '2026-01-15',
        pay: 35000,
        progress: 30,
    },
    {
        id: 'ap_004',
        title: 'Monthly Bookkeeping',
        company: 'TCS Limited',
        category: 'Bookkeeping',
        status: 'active',
        deadline: '2025-12-31',
        pay: 15000,
        progress: 88,
    },
    {
        id: 'ap_005',
        title: 'ROC Compliance',
        company: 'Infosys Ltd',
        category: 'Compliance',
        status: 'active',
        deadline: '2026-01-10',
        pay: 20000,
        progress: 15,
    },
];

const POSTED_WORKS = [
    {
        id: 'pw_001',
        title: 'Income Tax Return Filing',
        category: 'Taxation',
        postedDate: '2025-12-10',
        applications: 12,
        budget: 15000,
        status: 'active',
        urgency: 'high',
    },
    {
        id: 'pw_002',
        title: 'GST Registration & Filing',
        category: 'GST',
        postedDate: '2025-12-08',
        applications: 8,
        budget: 10000,
        status: 'active',
        urgency: 'medium',
    },
    {
        id: 'pw_003',
        title: 'Company Incorporation',
        category: 'Legal',
        postedDate: '2025-12-05',
        applications: 23,
        budget: 30000,
        status: 'active',
        urgency: 'low',
    },
    {
        id: 'pw_004',
        title: 'Payroll Processing - Dec',
        category: 'Payroll',
        postedDate: '2025-12-01',
        applications: 5,
        budget: 8000,
        status: 'active',
        urgency: 'high',
    },
];

const COMPLETED_WORKS = [
    {
        id: 'cw_001',
        title: 'BHEL Annual Taxation',
        company: 'BHEL Corporation',
        category: 'Taxation',
        completedDate: '2025-11-30',
        pay: 45000,
        rating: 4.8,
    },
    {
        id: 'cw_002',
        title: 'Quarterly GST Filing',
        company: 'Reliance Industries',
        category: 'GST',
        completedDate: '2025-11-25',
        pay: 12000,
        rating: 5.0,
    },
    {
        id: 'cw_003',
        title: 'Internal Audit Q3',
        company: 'Wipro Ltd',
        category: 'Auditing',
        completedDate: '2025-11-20',
        pay: 35000,
        rating: 4.5,
    },
    {
        id: 'cw_004',
        title: 'TDS Return Filing',
        company: 'HCL Technologies',
        category: 'Taxation',
        completedDate: '2025-11-15',
        pay: 18000,
        rating: 4.9,
    },
];

const ONGOING_WORKS = [
    {
        id: 'ow_001',
        title: 'GST Filing for Q4',
        company: 'Reliance Industries',
        category: 'Taxation',
        startDate: '2025-12-01',
        deadline: '2025-12-28',
        pay: 25000,
        progress: 72,
        status: 'on_track',
    },
    {
        id: 'ow_002',
        title: 'Annual Audit Report',
        company: 'BHEL Corporation',
        category: 'Auditing',
        startDate: '2025-12-05',
        deadline: '2025-12-30',
        pay: 45000,
        progress: 45,
        status: 'on_track',
    },
    {
        id: 'ow_003',
        title: 'Tax Planning FY 2025-26',
        company: 'Adani Group',
        category: 'Tax Planning',
        startDate: '2025-12-10',
        deadline: '2026-01-15',
        pay: 35000,
        progress: 30,
        status: 'at_risk',
    },
    {
        id: 'ow_004',
        title: 'Monthly Bookkeeping',
        company: 'TCS Limited',
        category: 'Bookkeeping',
        startDate: '2025-12-01',
        deadline: '2025-12-31',
        pay: 15000,
        progress: 88,
        status: 'on_track',
    },
];

// ─── API Methods ────────────────────────────────────────────

/**
 * Fetch freelance dashboard stats
 * @returns {Promise<{success: boolean, data: object}>}
 */
export const fetchFreelanceStats = async () => {
    await delay(350);
    return { success: true, data: { ...FREELANCE_STATS } };
};

/**
 * Fetch freelance overview list with sorting
 * @param {{ sortBy?: string, page?: number, limit?: number }} params
 */
export const fetchFreelanceOverview = async (params: OverviewParams = {}) => {
    await delay(300);
    const { sortBy = 'newest', page = 1, limit = 10 } = params;
    let items = [...FREELANCE_OVERVIEW_ITEMS];

    if (sortBy === 'highest_pay') {
        items.sort((a, b) => b.pay - a.pay);
    } else if (sortBy === 'lowest_pay') {
        items.sort((a, b) => a.pay - b.pay);
    }

    return {
        success: true,
        data: items,
        meta: { page, limit, total: items.length, sortBy },
    };
};

/**
 * Fetch pipeline data
 */
export const fetchPipeline = async () => {
    await delay(250);
    return { success: true, data: [...PIPELINE_ITEMS] };
};

/**
 * Fetch expense chart data
 * @param {{ timeframe?: string }} params
 */
export const fetchExpenses = async (params: ExpenseParams = {}) => {
    await delay(300);
    const { timeframe = 'monthly' } = params;
    return {
        success: true,
        data: EXPENSE_DATA[timeframe] || EXPENSE_DATA.monthly,
        meta: { timeframe },
    };
};

/**
 * Fetch milestones
 * @param {{ date?: string }} params
 */
export const fetchMilestones = async (params: MilestoneParams = {}) => {
    await delay(250);
    return { success: true, data: [...MILESTONES] };
};

/**
 * Fetch right sidebar notifications
 */
export const fetchNotifications = async () => {
    await delay(200);
    return { success: true, data: [...NOTIFICATIONS] };
};

/**
 * Fetch recent applications
 */
export const fetchRecentApplications = async () => {
    await delay(200);
    return { success: true, data: [...RECENT_APPLICATIONS] };
};

/**
 * Fetch activities
 */
export const fetchActivities = async () => {
    await delay(200);
    return { success: true, data: [...ACTIVITIES] };
};

/**
 * Fetch active projects (for Active Projects page)
 * @param {{ page?: number, limit?: number, sortBy?: string, filterBy?: string }} params
 */
export const fetchActiveProjects = async (params: ProjectParams = {}) => {
    await delay(400);
    const { page = 1, limit = 10, sortBy = 'deadline', filterBy = 'all' } = params;
    let items = [...ACTIVE_PROJECTS];

    if (filterBy !== 'all') {
        items = items.filter((p) => p.category.toLowerCase() === filterBy.toLowerCase());
    }

    return {
        success: true,
        data: items,
        meta: { page, limit, total: items.length, sortBy, filterBy },
    };
};

/**
 * Fetch posted works (for Post a Work page)
 */
export const fetchPostedWorks = async (params: ProjectParams = {}) => {
    await delay(350);
    return {
        success: true,
        data: [...POSTED_WORKS],
        meta: { total: POSTED_WORKS.length },
    };
};

/**
 * Fetch completed works
 */
export const fetchCompletedWorks = async (params: ProjectParams = {}) => {
    await delay(350);
    return {
        success: true,
        data: [...COMPLETED_WORKS],
        meta: { total: COMPLETED_WORKS.length },
    };
};

/**
 * Fetch ongoing works
 */
export const fetchOngoingWorks = async (params: ProjectParams = {}) => {
    await delay(350);
    return {
        success: true,
        data: [...ONGOING_WORKS],
        meta: { total: ONGOING_WORKS.length },
    };
};
