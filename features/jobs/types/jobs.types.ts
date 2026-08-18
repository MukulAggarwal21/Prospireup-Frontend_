export interface ListingItem {
    id: string;
    title: string;
    companyName: string;
    logo: string;
    location: string;
    salary: string;
    date: string;
    applicantCount?: number;
    status?: "active" | "closed" | "draft";
    type?: string; // e.g., "Full-time", "Freelance"
    isBookmarked?: boolean;
}

export interface RecruitingContact {
    name: string;
    role: string;
    email: string;
    phone: string;
    avatar: string;
}

export interface ListingDetails extends ListingItem {
    description?: string;
    requirements?: string[];
    typeOfWork?: string;
    resourcesRequired?: string;
    amenities?: string;
    recruitingContact?: RecruitingContact;
    tags?: string[];
}

export interface ListingState<T> {
    items: T[];
    selectedId: string | null;
    isLoading: boolean;
    error: string | null;
}
