import axios, { AxiosResponse } from 'axios';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  smsWebhookId?: string;
  onboarded?: boolean;
}

export interface ApiResponse<T> {
  header: {
    responsecode: string;
    message: string;
  };
  body: T;
}

interface Transaction {
  id: string;                 // backend uses UUID
  transactionDate: string;    // ISO date from Spring
  description: string;
  amount: number;
  category: string;
  type: 'DEBIT' | 'CREDIT';   // from backend
  source?: 'bank' | 'mpesa';  // optional if backend doesn't send it
}

export const getTransactions = (): Promise<AxiosResponse<ApiResponse<Transaction[]>>> => {
  return api.get('/api/transactions');
};


const api = axios.create({
  baseURL: 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
  },
  // Allow sending cookies for OAuth2 login
  withCredentials: true,
});

// Add Authorization header if JWT exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const NGROK_WEBHOOK_BASE = "https://065e-41-89-18-2.ngrok-free.app";

// Auth API
export const register = (data: any) => api.post('/api/auth/register', data);

export const login = (data: any) => api.post('/api/auth/login', data);

export const googleLogin = () => {
  window.location.href = 'http://localhost:8080/oauth2/authorization/google';
};

// The fixed `/me` endpoint call — works for JWT or OAuth2
export const me = (): Promise<AxiosResponse<ApiResponse<UserProfile>>> => api.get('/api/auth/me');

// Webhook helper
export const getFormattedWebhookUrl = (webhookId: string) => {
  return `${NGROK_WEBHOOK_BASE}/api/webhook/sms/${webhookId}`;
};

export default api;
