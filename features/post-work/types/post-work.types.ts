/**
 * Post Freelance Work — Type Definitions
 *
 * Centralizes all type contracts for the post-work form.
 * Used across validation schemas, form components, and API integration.
 */

/** Supported currency codes for the payment section */
export type CurrencyCode = 'USD' | 'EUR' | 'INR' | 'GBP' | 'AED';

/** Work type options for the dropdown */
export type WorkType =
    | 'on-site'
    | 'remote'
    | 'hybrid'
    | 'contract'
    | 'part-time'
    | 'full-time';

/** Category options for the dropdown */
export type WorkCategory =
    | 'web-development'
    | 'mobile-app-development'
    | 'ui-ux-design'
    | 'graphic-design'
    | 'data-science'
    | 'marketing'
    | 'content-writing'
    | 'other';

/** Shape of the form data submitted to the API */
export interface PostWorkFormData {
    clientName: string;
    workType: WorkType;
    category: WorkCategory;
    customCategory: string;
    location: string;
    city: string;
    state: string;
    pincode: string;
    resourcesRequired: string;
    dateFrom: string;
    dateTo: string;
    pay: string;
    currency: CurrencyCode;
    timeFrom: string;
    timeTo: string;
    requirements: string;
    foodAmenities: string;
    description: string;
    amenitiesProvided: boolean;
}

/** File metadata after a successful upload pick */
export interface UploadedFile {
    name: string;
    size: number;
    type: string;
    file: File;
}

/** Currency option for dropdown rendering */
export interface CurrencyOption {
    code: CurrencyCode;
    symbol: string;
    label: string;
}

/** Dropdown option generic shape */
export interface SelectOption<T extends string = string> {
    value: T;
    label: string;
}
