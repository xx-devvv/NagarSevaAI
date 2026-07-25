// ============================================
// NagarSeva - API Service Layer
// Handles snake_case ↔ camelCase conversion
// between backend and frontend types.
// ============================================

import axios, { AxiosError } from 'axios';
import { config } from '@/config';
import type {
  Complaint,
  ComplaintFormData,
  DashboardStats,
  AIAnalysis,
  StatusUpdate,
  TrackingInfo,
} from '@/types';

const api = axios.create({
  baseURL: config.API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ============================================
// CamelCase ↔ SnakeCase conversion helpers
// ============================================

function toCamel(str: string): string {
  return str.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
}

function toSnake(str: string): string {
  return str.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);
}

function deepCamel(obj: any): any {
  if (Array.isArray(obj)) return obj.map(deepCamel);
  if (obj !== null && typeof obj === 'object' && !(obj instanceof Date)) {
    const result: Record<string, any> = {};
    for (const [key, value] of Object.entries(obj)) {
      result[toCamel(key)] = deepCamel(value);
    }
    return result;
  }
  return obj;
}

// Response interceptor: convert snake_case backend → camelCase frontend
api.interceptors.response.use(
  (response) => {
    response.data = deepCamel(response.data);
    return response;
  },
  (error: AxiosError) => {
    if (error.response) {
      const data = error.response.data as any;
      return Promise.reject(new Error(data?.detail || data?.message || 'An error occurred'));
    }
    if (error.request) {
      return Promise.reject(new Error('Network error. Please check your connection.'));
    }
    return Promise.reject(error);
  }
);

// ============================================
// Complaints
// ============================================

export async function createComplaint(data: ComplaintFormData): Promise<{ complaint: Complaint; trackingId: string }> {
  const formData = new FormData();
  formData.append('title', data.title);
  formData.append('description', data.description);
  formData.append('category', data.category);
  formData.append('severity', data.severity);
  // Backend expects snake_case field names
  formData.append('is_anonymous', String(data.isAnonymous));
  formData.append('latitude', String(data.location.latitude || 0));
  formData.append('longitude', String(data.location.longitude || 0));
  formData.append('address', data.location.address);
  // Only send contact info when not anonymous
  if (!data.isAnonymous) {
    if (data.name) formData.append('name', data.name);
    if (data.email) formData.append('email', data.email);
  }
  if (data.image) formData.append('image', data.image);

  const response = await api.post('/complaints', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
}

export async function listComplaints(params?: {
  status?: string;
  category?: string;
  severity?: string;
  department?: string;
  page?: number;
  limit?: number;
}): Promise<{ complaints: Complaint[]; total: number }> {
  const response = await api.get('/complaints', { params });
  return response.data;
}

export async function getComplaint(id: string): Promise<Complaint> {
  const response = await api.get(`/complaints/${id}`);
  return response.data;
}

export async function updateComplaintStatus(id: string, update: StatusUpdate): Promise<Complaint> {
  // Convert frontend camelCase to backend snake_case
  const payload: Record<string, any> = { status: update.status };
  if (update.notes) payload.notes = update.notes;
  const response = await api.patch(`/complaints/${id}/status`, payload);
  return response.data;
}

export async function trackComplaint(trackingId: string): Promise<TrackingInfo> {
  const response = await api.get(`/complaints/track/${trackingId}`);
  return response.data;
}

// ============================================
// Dashboard
// ============================================

export async function getDashboardStats(): Promise<DashboardStats> {
  const response = await api.get('/dashboard/stats');
  return response.data;
}

// ============================================
// AI Analysis
// ============================================

export async function analyzeComplaint(data: {
  title: string;
  description: string;
  category?: string;
}): Promise<AIAnalysis> {
  const response = await api.post('/ai/analyze', data);
  return response.data;
}

export async function analyzeImage(file: File): Promise<AIAnalysis> {
  const formData = new FormData();
  formData.append('image', file);
  const response = await api.post('/ai/analyze-image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
}

// ============================================
// Health
// ============================================

export async function healthCheck(): Promise<{ status: string }> {
  const response = await api.get('/health');
  return response.data;
}

export default api;
