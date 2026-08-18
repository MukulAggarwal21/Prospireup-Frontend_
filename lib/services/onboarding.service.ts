const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://dev-api.prospireup.com';

export interface RecruiterProfilePayload {
  companyName: string;
  logo?: string | File | null;
  workEmail: string;
  description: string;
  employeeCount: number | string;
  recruiterRole: string;
  areaAddress: string;
  city: string;
  state: string;
  country: string;
  entityType: 'CA_FIRM' | 'COMPANY';
  firmType?: string;
  cin?: string;
  isAuthorizedRecruiter: boolean;
  acceptedTermsAndConditions: boolean;
  linkedinProfile?: string;
  website?: string;
}

export class OnboardingService {
  /**
   * Submit the recruiter onboarding profile.
   * TODO: Replace mock with real API when ready.
   *
   * Steps to integrate:
   *  1. Uncomment the fetch block below.
   *  2. Remove the mock Promise at the bottom.
   *  3. Attach your auth token from the session/cookie store.
   */
  static async submitRecruiterProfile(data: RecruiterProfilePayload): Promise<any> {
    // ── Real API (uncomment when ready) ─────────────────────────────────────
    // const body = new FormData();
    // Object.entries(data).forEach(([key, value]) => {
    //   if (value !== null && value !== undefined) {
    //     body.append(key, value instanceof File ? value : String(value));
    //   }
    // });
    // const response = await fetch(`${API_URL}/api/v1/recruiter/profile`, {
    //   method: 'POST',
    //   headers: {
    //     // Authorization: `Bearer ${getAuthToken()}`,   // attach token here
    //   },
    //   body,
    // });
    // if (!response.ok) {
    //   const errorData = await response.json().catch(() => ({}));
    //   throw new Error(errorData.message || 'Failed to submit profile');
    // }
    // return response.json();
    // ────────────────────────────────────────────────────────────────────────

    // Temporary mock — simulates network delay
    return new Promise((resolve) => setTimeout(() => resolve({ success: true }), 900));
  }

  /**
   * Upload company logo separately (if the API supports it as its own endpoint).
   * TODO: Uncomment when the upload endpoint is ready.
   */
  static async uploadLogo(file: File): Promise<{ url: string }> {
    // ── Real API (uncomment when ready) ─────────────────────────────────────
    // const formData = new FormData();
    // formData.append('logo', file);
    // const response = await fetch(`${API_URL}/api/v1/recruiter/logo`, {
    //   method: 'POST',
    //   body: formData,
    // });
    // if (!response.ok) {
    //   const errorData = await response.json().catch(() => ({}));
    //   throw new Error(errorData.message || 'Logo upload failed');
    // }
    // return response.json();
    // ────────────────────────────────────────────────────────────────────────

    // Temporary mock
    return new Promise((resolve) =>
      setTimeout(() => resolve({ url: URL.createObjectURL(file) }), 500)
    );
  }
}
