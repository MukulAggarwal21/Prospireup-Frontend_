/**
 * Post Work — Constants & Configuration
 *
 * All dropdown options, limits, messages, and config values
 * consumed by the post-work form. No magic strings in components.
 */

import type {
    CurrencyCode,
    CurrencyOption,
    SelectOption,
    WorkCategory,
    WorkType,
} from '@/features/post-work/types/post-work.types';

/* ────────────────────────────── Field limits ────────────────────────────── */

export const POST_WORK_LIMITS = Object.freeze({
    CLIENT_NAME_MAX: 120,
    LOCATION_MAX: 200,
    CITY_MAX: 100,
    STATE_MAX: 100,
    PINCODE_MAX: 10,
    REQUIREMENTS_MAX: 500,
    FOOD_AMENITIES_MAX: 500,
    DESCRIPTION_MAX: 2000,
    CUSTOM_CATEGORY_MAX: 80,
    PAY_MAX: 10_000_000,
    EXCEL_MAX_SIZE_MB: 50,
    EXCEL_MAX_SIZE_BYTES: 50 * 1024 * 1024,
});

/* ────────────────────────────── Dropdown options ────────────────────────── */

export const WORK_TYPE_OPTIONS: ReadonlyArray<SelectOption<WorkType>> = [
    { value: 'on-site', label: 'On-site' },
    { value: 'remote', label: 'Remote' },
    { value: 'hybrid', label: 'Hybrid' },
    { value: 'contract', label: 'Contract' },
    { value: 'part-time', label: 'Part-time' },
    { value: 'full-time', label: 'Full-time' },
] as const;

export const CATEGORY_OPTIONS: ReadonlyArray<SelectOption<WorkCategory>> = [
    { value: 'web-development', label: 'Web Development' },
    { value: 'mobile-app-development', label: 'Mobile App Development' },
    { value: 'ui-ux-design', label: 'UI/UX Design' },
    { value: 'graphic-design', label: 'Graphic Design' },
    { value: 'data-science', label: 'Data Science' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'content-writing', label: 'Content Writing' },
    { value: 'other', label: 'Other' },
] as const;

export const RESOURCE_OPTIONS: ReadonlyArray<SelectOption<string>> = [
    { value: '1', label: '1' },
    { value: '2', label: '2' },
    { value: '3', label: '3' },
    { value: '4', label: '4' },
    { value: '5', label: '5' },
    { value: '6', label: '6' },
] as const;

export const CURRENCY_OPTIONS: ReadonlyArray<CurrencyOption> = [
    { code: 'USD', symbol: '$', label: 'USD' },
    { code: 'EUR', symbol: '€', label: 'EUR' },
    { code: 'INR', symbol: '₹', label: 'INR' },
    { code: 'GBP', symbol: '£', label: 'GBP' },
    { code: 'AED', symbol: 'د.إ', label: 'AED' },
] as const;

/* ────────────────────────────── Accepted file types ─────────────────────── */

export const EXCEL_ACCEPT_TYPES = [
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
    'application/vnd.ms-excel', // .xls
] as const;

export const EXCEL_ACCEPT_EXTENSIONS = '.xlsx,.xls';

/* ────────────────────────────── Messages ────────────────────────────────── */

export const POST_WORK_MESSAGES = Object.freeze({
    UPLOAD_HINT: 'Only Excel files (.xlsx, .xls) are accepted.',
    UPLOAD_SUCCESS: 'File uploaded successfully.',
    UPLOAD_ERROR_TYPE: 'Invalid file type. Only .xlsx and .xls files are accepted.',
    UPLOAD_ERROR_SIZE: `File size exceeds ${POST_WORK_LIMITS.EXCEL_MAX_SIZE_MB}MB limit.`,
    SUBMIT_SUCCESS: 'Freelance work posted successfully!',
    SUBMIT_ERROR: 'Failed to post work. Please try again.',
    TEMPLATE_FILENAME: 'freelance-work-template.xlsx',
});

/* ────────────────────────────── Default form values ─────────────────────── */

export const DEFAULT_CURRENCY: CurrencyCode = 'USD';

/** Format a Date to DD-MM-YYYY */
export const formatDateDDMMYYYY = (date: Date): string => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
};

/**
 * Static placeholder used during SSR so server/client HTML match.
 * The real date is set on the client after hydration via useEffect.
 */
const PLACEHOLDER_DATE = '01-01-2026';

export const getDefaultFormValues = () => ({
    clientName: '',
    workType: '' as WorkType,
    category: '' as WorkCategory,
    customCategory: '',
    location: '',
    city: '',
    state: '',
    pincode: '',
    resourcesRequired: '',
    dateFrom: PLACEHOLDER_DATE,
    dateTo: PLACEHOLDER_DATE,
    pay: '',
    currency: DEFAULT_CURRENCY,
    timeFrom: '09:30 AM',
    timeTo: '09:30 AM',
    requirements: '',
    foodAmenities: '',
    description: '',
    amenitiesProvided: false,
});
