// User access and subscription API functions
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export interface User {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  country: string;
  subscription_level: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}

export interface UserAccess {
  subscription_level: string;
  allowed_difficulties: string[];
  free_tasks: number;
  completed_tasks: number;
  max_tasks_per_day?: number;
}

export interface CurrencyConversion {
  original_amount: number;
  original_currency: string;
  converted_amount: number;
  converted_currency: string;
  exchange_rate: number;
  country: string;
  payment_method: string;
}

class UserAPI {
  private getAuthHeaders(): HeadersInit {
    const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    };
  }

  async getUserAccess(): Promise<UserAccess> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/user/access`, {
        method: 'GET',
        headers: this.getAuthHeaders()
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error getting user access:', error);
      // Return mock data for development
      return {
        subscription_level: 'free',
        allowed_difficulties: ['easy'],
        free_tasks: 3,
        completed_tasks: 0,
        max_tasks_per_day: 3
      };
    }
  }

  async getCurrencyConversion(amount: number, packageName: string): Promise<CurrencyConversion> {
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/payment/convert?amount=${amount}&package_name=${encodeURIComponent(packageName)}`,
        {
          method: 'GET',
          headers: this.getAuthHeaders(),
        }
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error converting currency:', error);
      // Return mock data for development
      return {
        original_amount: amount,
        original_currency: 'USD',
        converted_amount: amount * 150, // Mock KES conversion
        converted_currency: 'KES',
        exchange_rate: 150,
        country: 'Kenya',
        payment_method: 'M-Pesa'
      };
    }
  }

  async login(email: string, password: string): Promise<LoginResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Store token and user data
      if (data.token) {
        localStorage.setItem('authToken', data.token);
        if (data.user) {
          localStorage.setItem('user', JSON.stringify(data.user));
        }
      }
      
      return data;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  logout(): void {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    sessionStorage.removeItem('authToken');
    sessionStorage.removeItem('user');
  }
}

export const userAPI = new UserAPI();
