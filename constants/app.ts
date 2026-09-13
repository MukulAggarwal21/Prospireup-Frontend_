/* ============================================
 * Application-wide Constants
 * ============================================ */

export const APP_NAME = "ProspireUp";
export const APP_TAGLINE = "Career Platform for Finance Professionals";

// Professional courses supported
export const PROFESSIONAL_COURSES = [
    { value: "CA", label: "Chartered Accountant (CA)" },
    { value: "CS", label: "Company Secretary (CS)" },
    { value: "CMA", label: "Cost & Management Accountant (CMA)" },
    { value: "CFA", label: "Chartered Financial Analyst (CFA)" },
] as const;

// Student classifications
export const STUDENT_CLASSIFICATIONS = [
    { value: "articleship_trainee", label: "Articleship Trainee" },
    { value: "semi_qualified_ca", label: "Semi-Qualified CA" },
    { value: "qualified_ca", label: "Qualified CA" },
    { value: "paid_assistant", label: "Paid Assistant" },
    { value: "cs_student", label: "CS Student" },
    { value: "cma_student", label: "CMA Student" },
] as const;

// Job types
export const JOB_TYPES = [
    { value: "articleship", label: "Articleship" },
    { value: "semi_qualified", label: "Semi-Qualified Role" },
    { value: "qualified_ca", label: "Qualified CA Role" },
    { value: "industrial_training", label: "Industrial Training" },
] as const;

// Work modes
export const WORK_MODES = [
    { value: "onsite", label: "On-site" },
    { value: "hybrid", label: "Hybrid" },
    { value: "remote", label: "Remote" },
] as const;

// Freelance work types
export const FREELANCE_WORK_TYPES = [
    { value: "audit", label: "Audit" },
    { value: "verification", label: "Verification" },
    { value: "taxation", label: "Taxation" },
    { value: "accounting", label: "Accounting" },
    { value: "compliance", label: "Compliance" },
    { value: "custom", label: "Custom Work" },
] as const;

// Domains & subdomains
export const DOMAINS = [
    {
        value: "audit",
        label: "Audit & Assurance",
        subdomains: ["Statutory Audit", "Internal Audit", "Tax Audit", "Bank Audit", "GST Audit"],
    },
    {
        value: "taxation",
        label: "Taxation",
        subdomains: ["Direct Tax", "Indirect Tax", "GST", "International Taxation", "Transfer Pricing"],
    },
    {
        value: "accounting",
        label: "Accounting & Finance",
        subdomains: ["Financial Accounting", "Cost Accounting", "Management Accounting", "Bookkeeping"],
    },
    {
        value: "corporate_law",
        label: "Corporate Law & Compliance",
        subdomains: ["Company Law", "SEBI Regulations", "FEMA", "Insolvency & Bankruptcy"],
    },
    {
        value: "advisory",
        label: "Advisory & Consulting",
        subdomains: ["Business Valuation", "Due Diligence", "Mergers & Acquisitions", "Financial Planning"],
    },
    {
        value: "finance",
        label: "Corporate Finance",
        subdomains: ["Financial Analysis", "Budgeting & Forecasting", "Treasury Management", "Risk Management"],
    },
] as const;

// Application statuses with display metadata
export const APPLICATION_STATUS_MAP = {
    pending: { label: "Pending", color: "#F59E0B", bgColor: "#FEF3C7" },
    interview_scheduled: { label: "Interview Scheduled", color: "#3B82F6", bgColor: "#DBEAFE" },
    hired: { label: "Hired", color: "#10B981", bgColor: "#D1FAE5" },
    rejected: { label: "Rejected", color: "#EF4444", bgColor: "#FEE2E2" },
} as const;

// Freelance application statuses
export const FREELANCE_STATUS_MAP = {
    pending: { label: "Pending", color: "#F59E0B" },
    allotted: { label: "Allotted", color: "#3B82F6" },
    in_progress: { label: "In Progress", color: "#8B5CF6" },
    submitted: { label: "Submitted", color: "#6366F1" },
    approved: { label: "Approved", color: "#10B981" },
    rejected: { label: "Rejected", color: "#EF4444" },
    payment_pending: { label: "Payment Pending", color: "#F97316" },
    paid: { label: "Paid", color: "#059669" },
} as const;

// Pagination defaults
export const PAGINATION = {
    DEFAULT_PAGE: 1,
    DEFAULT_LIMIT: 12,
    OPTIONS: [12, 24, 48],
} as const;

// File upload limits
export const FILE_LIMITS = {
    RESUME_MAX_SIZE: 5 * 1024 * 1024, // 5MB
    AVATAR_MAX_SIZE: 2 * 1024 * 1024, // 2MB
    LOGO_MAX_SIZE: 2 * 1024 * 1024, // 2MB
    DOCUMENT_MAX_SIZE: 10 * 1024 * 1024, // 10MB
    ALLOWED_RESUME_TYPES: [".pdf", ".doc", ".docx"],
    ALLOWED_IMAGE_TYPES: [".jpg", ".jpeg", ".png", ".webp"],
} as const;

// ProspireUp commission
export const PLATFORM_COMMISSION_RATE = 0.10; // 10%
