import { ListingItem, ListingDetails } from "@/features/jobs/types/jobs.types";

const MOCK_DATA: ListingDetails[] = [
    {
        id: "1",
        title: "Taxation Officer",
        companyName: "META Company",
        logo: "https://api.dicebear.com/7.x/initials/svg?seed=MC",
        location: "Mumbai, Maharashtra",
        salary: "₹20,000",
        date: "20th November, 2025",
        applicantCount: 366,
        typeOfWork: "Taxation And Compliance Services",
        requirements: [
            "In-Depth Understanding Of Both Direct And Indirect Taxation. Proficient In Managing GST Submissions, TDS Filings, And Calculating Income Tax.",
            "Familiar With Tax Software Such As TaxPro, FinTrack, Or TaxEase. Skilled In Addressing Client Tax Inquiries And Ensuring Precise, Punctual Submissions.",
            "Highly Detail-Oriented, Analytical, And Dependable In Adhering To Deadlines. Strong Practical Knowledge Of Direct & Indirect Taxation.",
            "Ability To Handle GST Filing, TDS Returns, And Income Tax Computations. Experience With Tax Software Like ClearTax, Tally, Or Genius."
        ],
        resourcesRequired: "2 Chartered Accountants (Semi-Qualified Or Qualified)",
        amenities: "Only Tea",
        recruitingContact: {
            name: "Jay Vaughn",
            role: "Manager",
            email: "Pavan@ProspireUp.com",
            phone: "011-024-2411",
            avatar: "https://i.pravatar.cc/150?u=jay"
        }
    },
    {
        id: "2",
        title: "Compliance Specialist",
        companyName: "Alpha Innovations",
        logo: "https://api.dicebear.com/7.x/initials/svg?seed=AI",
        location: "Pune, Maharashtra",
        salary: "₹25,000",
        date: "15th December, 2025",
        applicantCount: 412,
        typeOfWork: "Corporate Compliance",
        requirements: [
            "Experience in SEBI regulations and ROC filings.",
            "Proficient in annual report preparation.",
            "Strong legal research and drafting skills."
        ],
        resourcesRequired: "1 Company Secretary",
        amenities: "Fixed Lunch provided",
        recruitingContact: {
            name: "Sarah Chen",
            role: "HR Lead",
            email: "sarah@alphainno.com",
            phone: "022-445-9988",
            avatar: "https://i.pravatar.cc/150?u=sarah"
        }
    },
    {
        id: "3",
        title: "Financial Analyst",
        companyName: "Beta Solutions",
        logo: "https://api.dicebear.com/7.x/initials/svg?seed=BS",
        location: "Bangalore, Karnataka",
        salary: "₹22,500",
        date: "5th January, 2026",
        applicantCount: 289,
        typeOfWork: "Financial Planning & Analysis",
        requirements: [
            "Expertise in Excel and SQL.",
            "Forecasting and budgeting experience.",
            "CFA Level 1 preferred."
        ],
        resourcesRequired: "3 Analysts",
        amenities: "Gym membership, Free snacks",
        recruitingContact: {
            name: "Michael Ross",
            role: "Finance Director",
            email: "mike@betasol.com",
            phone: "080-667-1234",
            avatar: "https://i.pravatar.cc/150?u=mike"
        }
    }
];

export const ListingService = {
    async getListings(): Promise<ListingItem[]> {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 800));
        return MOCK_DATA.map(({ requirements, ...item }) => item);
    },

    async getListingDetails(id: string): Promise<ListingDetails | null> {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));
        const item = MOCK_DATA.find(i => i.id === id);
        return item || null;
    }
};
