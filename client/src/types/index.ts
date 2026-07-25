// ============================================
// NagarSeva - TypeScript Type Definitions
// ============================================

export type ComplaintStatus = 'submitted' | 'assigned' | 'in_progress' | 'resolved' | 'rejected';
export type Severity = 'low' | 'medium' | 'high' | 'critical';
export type UserRole = 'citizen' | 'authority' | 'admin';

export interface Complaint {
  id: string;
  title: string;
  description: string;
  category: string;
  severity: Severity;
  status: ComplaintStatus;
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  imageUrl?: string;
  department?: string;
  trackingId: string;
  isAnonymous: boolean;
  submittedAt: string;
  updatedAt: string;
  assignedTo?: string;
  notes?: string;
  citizenName?: string;
  citizenEmail?: string;
  estimatedResolution?: string;
}

export interface DashboardStats {
  total: number;
  open: number;
  resolved: number;
  inProgress: number;
  averageResolutionTime: number;
  categoryBreakdown: { name: string; count: number }[];
  departmentWorkload: { department: string; count: number }[];
  recentComplaints: Complaint[];
  monthlyTrend: { month: string; count: number }[];
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  department?: string;
  avatar?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isDemoMode: boolean;
}

export interface ComplaintFormData {
  title: string;
  description: string;
  category: string;
  severity: Severity;
  location: {
    latitude: number | null;
    longitude: number | null;
    address: string;
  };
  image?: File;
  isAnonymous: boolean;
  name?: string;
  email?: string;
}

export interface AIAnalysis {
  category: string;
  department: string;
  severity: Severity;
  summary: string;
  confidence: number;
}

export interface StatusUpdate {
  status: ComplaintStatus;
  notes?: string;
}

export interface TrackingInfo {
  status: ComplaintStatus;
  timeline: {
    status: ComplaintStatus;
    timestamp: string;
    note?: string;
  }[];
  complaint: Complaint;
}
