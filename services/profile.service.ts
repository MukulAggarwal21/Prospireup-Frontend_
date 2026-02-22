/**
 * Profile Service — Mock API layer
 * 
 * Architecture: All data flows through this service.
 * To connect real APIs, simply replace the mock implementations
 * with actual fetch/axios calls. No UI code changes required.
 */

// ─── Simulated network delay ────────────────────────────────
const delay = (ms = 600) => new Promise((resolve) => setTimeout(resolve, ms));

// ─── Types ────────────────────────────────────────────────

export type SocialLinks = {
    email?: string;
    linkedin?: string;
    website?: string;
    instagram?: string;
    twitter?: string
};

export type TeamMember = {
    id: string;
    name: string;
    email: string;
    phone: string;
    role: string;
    avatar?: string;
};

export type PersonalInfo = {
    firstName: string;
    lastName: string;
    email: string;
    gender: string;
    dateOfBirth: string;
    avatar?: string;
};

export type ContactDetails = {
    phoneNumber: string;
    country: string;
    address: string;
};

export type CompanyProfile = {
    id: string;
    name: string;
    verified: boolean;
    tagline: string;
    type: string;
    location: string;
    size: string;
    workMode: string;
    zipCode: string;
    coverImage?: string;
    logo?: string | null;
    socialLinks: SocialLinks;
    about: string;
    team: TeamMember[];
    // Edit-form fields
    workEmail?: string;
    frnCin?: string;
    companyDescription?: string;
    employeeCount?: string;
    companyStreet?: string;
    companyArea?: string;
    companyCity?: string;
    contactNumber?: string;
    linkedinProfile?: string;
    entityType: 'CA_FIRM' | 'COMPANY';
    personalInfo: PersonalInfo;
    contactDetails: ContactDetails;
};

export type SecuritySettings = {
    twoFactorAuth: boolean;
    publicCompanyProfile: boolean;
    assignmentConfidentiality: boolean;
    analyticsConsent: boolean;
    sessionTimeout: boolean;
    securityAlerts: boolean;
};

export type NotificationSettings = {
    newApplications: boolean;
    interviewScheduled: boolean;
    newFreelanceRequests: boolean;
    workSubmissionUpdates: boolean;
    paymentEscrowUpdates: boolean;
    newMessages: boolean;
    newsletterAlerts: boolean;
    marketInsights: boolean;
    featureUpdates: boolean;
};

// ─── Mock Data ──────────────────────────────────────────────

const COMPANY_PROFILE: CompanyProfile = {
    id: 'comp_001',
    name: 'Deall Job',
    verified: true,
    tagline: 'We connect top talents with top companies',
    type: 'Tech',
    location: 'Jakarta Selatan',
    size: '1-50 Employees',
    workMode: 'On Site',
    zipCode: '008567C',
    coverImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80',
    logo: null,
    socialLinks: {
        email: 'contact@dealljob.com',
        linkedin: 'https://linkedin.com/company/dealljob',
        website: 'https://dealljob.com',
    },
    about: `Deall Jobs is Indonesia’s largest job portal and mentoring platform, helping students and young professionals secure internships and full-time roles at top Indonesian companies. Beyond job listings, Deall is transforming how Indonesian talent connects with employers by democratizing access to career information and opportunities.
Recognizing that many ambitious and capable students lack the right exposure and guidance, Deall aims to bridge that gap — empowering Indonesian youth to develop their potential and build a better future.

Founded by a Harvard graduate, Deall has grown into a strong and mission-driven team. Within just one year, the company amassed over 2 million users, secured funding from Y Combinator, and was awarded Best App of 2021 by Google Play — outperforming several unicorns and other major competitors.

Deall is looking for passionate and committed individuals who thrive in fast-paced, entrepreneurial environments. Team members work closely with leadership to drive meaningful impact for Indonesia’s youth. Proficiency in both Bahasa Indonesia and English is preferred.`,
    team: [
        {
            id: 'emp_001',
            name: 'Jay Vaughn',
            email: 'Pavan@ProspireUp.com',
            phone: '011-024-2411',
            role: 'Manager',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
        },
    ],
    workEmail: '',
    frnCin: '',
    companyDescription: '',
    employeeCount: '',
    companyStreet: '',
    companyArea: '',
    companyCity: '',
    contactNumber: '',
    linkedinProfile: '',
    entityType: 'CA_FIRM',
    personalInfo: {
        firstName: 'Cameron',
        lastName: 'Williamson',
        email: 'Cameron',
        gender: 'Male',
        dateOfBirth: '23 December 2003',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
    },
    contactDetails: {
        phoneNumber: '+62 847 1723 1123',
        country: 'Indonesia',
        address: 'Parungkuda, Kab. Sukabumi',
    },
};

const SECURITY_SETTINGS: SecuritySettings = {
    twoFactorAuth: true,
    publicCompanyProfile: true,
    assignmentConfidentiality: true,
    analyticsConsent: true,
    sessionTimeout: true,
    securityAlerts: true,
};

const NOTIFICATION_SETTINGS: NotificationSettings = {
    newApplications: true,
    interviewScheduled: true,
    newFreelanceRequests: true,
    workSubmissionUpdates: true,
    paymentEscrowUpdates: true,
    newMessages: true,
    newsletterAlerts: true,
    marketInsights: true,
    featureUpdates: true,
};

// ─── API Methods ────────────────────────────────────────────

export const fetchCompanyProfile = async () => {
    await delay(800);
    return { success: true, data: { ...COMPANY_PROFILE } };
};

export const updateCompanyProfile = async (
    updates: Partial<CompanyProfile>
) => {
    await delay(600);
    Object.assign(COMPANY_PROFILE, updates);
    return { success: true, data: { ...COMPANY_PROFILE } };
};

export const fetchSecuritySettings = async () => {
    await delay(500);
    return { success: true, data: { ...SECURITY_SETTINGS } };
};

export const updateSecuritySetting = async (
    key: keyof SecuritySettings,
    value: boolean
) => {
    await delay(400);
    if (Math.random() < 0.02) {
        throw new Error('Network error: Failed to update setting');
    }
    SECURITY_SETTINGS[key] = value;
    return { success: true, data: { key, value } };
};

export const changePassword = async ({
    oldPassword,
    newPassword,
}: {
    oldPassword: string;
    newPassword: string;
}) => {
    await delay(1000);
    if (oldPassword === 'wrong') {
        return { success: false, error: 'Current password is incorrect.' };
    }
    // In a real API, you'd save `newPassword` here
    return { success: true, message: 'Password updated successfully.' };
};

export const fetchNotificationSettings = async () => {
    await delay(500);
    return { success: true, data: { ...NOTIFICATION_SETTINGS } };
};

export const updateNotificationSetting = async (
    key: keyof NotificationSettings,
    value: boolean
) => {
    await delay(400);
    if (Math.random() < 0.02) {
        throw new Error('Network error: Failed to update setting');
    }
    NOTIFICATION_SETTINGS[key] = value;
    return { success: true, data: { key, value } };
};