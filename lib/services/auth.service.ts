const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://dev-api.prospireup.com';

export class AuthService {
  static async signupRecruiter(data: any): Promise<any> {
    const response = await fetch(`${API_URL}/api/v1/auth/signup/recruiter`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || errorData.errors?.[0]?.msg || "Failed to sign up");
    }

    return response.json();
  }

  static async verifyOtp(data: { email: string; otp: string }): Promise<any> {
    const response = await fetch(`${API_URL}/api/v1/auth/verify-otp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || errorData.errors?.[0]?.msg || "OTP verification failed");
    }

    return response.json();
  }
}
