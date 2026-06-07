// ========================
// ENUMS
// ========================

export type UserRole = 'member' | 'admin' | 'super_admin';
export type MemberStatus = 'pending' | 'active' | 'expired' | 'suspended';
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';
export type PaymentMethod = 'wave' | 'orange_money' | 'free_money' | 'expresso' | 'visa' | 'mastercard';

// ========================
// MODÈLES
// ========================

export interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  isActive: boolean;
  address?: string;
  photo?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Member {
  _id: string;
  user: string | User;
  memberNumber: string;
  status: MemberStatus;
  issueDate?: string;
  expiryDate?: string;
  renewalCount: number;
  qrCodeUrl?: string;
  cardUrl?: string;
  isActive?: boolean;
  expiringSoon?: boolean;
  createdAt: string;
}

export interface Payment {
  _id: string;
  user: string | User;
  member: string | Member;
  amount: number;
  currency: string;
  status: PaymentStatus;
  method?: PaymentMethod;
  paydunyaInvoiceToken?: string;
  paydunyaTransactionId?: string;
  paidAt?: string;
  createdAt: string;
}

export interface Card {
  _id: string;
  member: string;
  pdfUrl: string;
  qrCodeUrl: string;
  qrCodeData: string;
  version: number;
  generatedAt: string;
}

export interface Notification {
  _id: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

// ========================
// RÉPONSES API
// ========================

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  pagination?: Pagination;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface AuthData {
  user: User;
  tokens: { accessToken: string; refreshToken: string };
}

// ========================
// STATISTIQUES ADMIN
// ========================

export interface AdminStats {
  members: {
    total: number;
    active: number;
    expired: number;
    suspended: number;
    pending: number;
    newThisMonth: number;
  };
  revenue: {
    monthly: number;
    monthlyCount: number;
    annual: number;
    annualCount: number;
  };
  last6Months: Array<{
    _id: { year: number; month: number };
    total: number;
    count: number;
  }>;
}

// ========================
// FORMULAIRES
// ========================

export interface RegisterFormData {
  name: string;
  email: string;
  phone: string;
  password: string;
  address?: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface ProfileUpdateData {
  name?: string;
  phone?: string;
  address?: string;
}
