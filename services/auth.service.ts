const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002/api/v1';

export class AuthService {
  static async signupRecruiter(data: any): Promise<any> {
    const response = await fetch(`${API_URL}/auth/signup/recruiter`, {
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
}
