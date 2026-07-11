import { ContactFormData } from "@/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

class ApiService {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  async submitContactForm(data: ContactFormData): Promise<{ success: boolean; message: string }> {
    return this.request("/contact", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async subscribeNewsletter(email: string): Promise<{ success: boolean; message: string }> {
    return this.request("/newsletter", {
      method: "POST",
      body: JSON.stringify({ email }),
    });
  }

  async sendAIMessage(message: string, history: Array<{ role: string; content: string }>): Promise<{ response: string }> {
    return this.request("/ai-consultant", {
      method: "POST",
      body: JSON.stringify({ message, history }),
    });
  }
}

export const apiService = new ApiService(API_BASE_URL);
