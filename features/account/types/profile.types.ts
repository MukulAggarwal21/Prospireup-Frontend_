export interface TeamMember {
    id: string;
    name: string;
    role: string;
    avatar?: string;
    email?: string;
    phone?: string;
}

export interface ProfileData {
    name: string;
    coverImage?: string;
    workEmail: string;
    frnCin: string;
    companyDescription: string;
    employeeCount: string;
    companyStreet: string;
    companyArea: string;
    companyCity: string;
    contactNumber: string;
    linkedinProfile: string;
    entityType: string;
    about: string;
    personalInfo: {
        firstName: string;
        lastName: string;
        email: string;
        gender: string;
        dateOfBirth: string;
        avatar: string;
    };
    contactDetails: {
        phoneNumber: string;
        country: string;
        address: string;
    };
    team?: Array<TeamMember>;
    // Missing fields found in ProfileHeader
    verified?: boolean;
    tagline?: string;
    type?: string;
    location?: string;
    size?: string;
    workMode?: string;
    socialLinks?: {
        instagram?: string;
        linkedin?: string;
        twitter?: string;
        website?: string;
        email?: string;
    };
}

export type SecurityData = Record<string, boolean>;

export interface PasswordState {
    loading: boolean;
    success: boolean;
    error: string | null;
}

export type NotificationData = Record<string, boolean>;
