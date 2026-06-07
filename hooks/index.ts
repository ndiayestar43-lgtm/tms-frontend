'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import api from '../lib/axios';
import { useAuthStore } from '../store';
import { ApiResponse, AuthData, Member, AdminStats, Payment, User } from '../types';
import { AxiosError } from 'axios';

// ========================
// HOOK AUTH
// ========================

export const useAuth = () => {
  const router = useRouter();
  const { setAuth, logout: storeLogout, setLoading, isLoading, user, isAuthenticated } = useAuthStore();
  const [error, setError] = useState<string | null>(null);

  const register = useCallback(async (formData: {
    name: string; email: string; phone: string; password: string; address?: string;
  }) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.post<ApiResponse<AuthData>>('/auth/register', formData);
      if (data.success && data.data) {
        setAuth(data.data.user, data.data.tokens.accessToken, data.data.tokens.refreshToken);
        router.push('/dashboard');
      }
      return { success: true };
    } catch (err) {
      const error = err as AxiosError<ApiResponse>;
      const msg = error.response?.data?.message || 'Erreur lors de l\'inscription.';
      setError(msg);
      return { success: false, error: msg };
    } finally {
      setLoading(false);
    }
  }, [setAuth, setLoading, router]);

  const login = useCallback(async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.post<ApiResponse<AuthData>>('/auth/login', { email, password });
      if (data.success && data.data) {
        setAuth(data.data.user, data.data.tokens.accessToken, data.data.tokens.refreshToken);
        const role = data.data.user.role;
        if (role === 'admin' || role === 'super_admin') {
          router.push('/admin');
        } else {
          router.push('/dashboard');
        }
      }
      return { success: true };
    } catch (err) {
      const error = err as AxiosError<ApiResponse>;
      const msg = error.response?.data?.message || 'Email ou mot de passe incorrect.';
      setError(msg);
      return { success: false, error: msg };
    } finally {
      setLoading(false);
    }
  }, [setAuth, setLoading, router]);

  const logout = useCallback(async () => {
    try {
      await api.post('/auth/logout');
    } catch { /* ignore */ } finally {
      storeLogout();
      router.push('/auth/login');
    }
  }, [storeLogout, router]);

  return { register, login, logout, error, isLoading, user, isAuthenticated };
};

// ========================
// HOOK MEMBRE
// ========================

export const useMember = () => {
  const [member, setMemberState] = useState<Member | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { setMember } = useAuthStore();

  const fetchProfile = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get<ApiResponse<{ user: User; member: Member }>>('/member/profile');
      if (data.data?.member) {
        setMemberState(data.data.member);
        setMember(data.data.member);
      }
      return data.data;
    } catch (err) {
      const error = err as AxiosError<ApiResponse>;
      setError(error.response?.data?.message || 'Erreur chargement profil.');
    } finally {
      setLoading(false);
    }
  }, [setMember]);

  const fetchCard = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get<ApiResponse<{ member: Member }>>('/member/card');
      return data.data;
    } catch (err) {
      const error = err as AxiosError<ApiResponse>;
      setError(error.response?.data?.message || 'Erreur chargement carte.');
    } finally {
      setLoading(false);
    }
  }, []);

  const downloadCard = useCallback(async () => {
    try {
      const response = await api.get('/card/download', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'carte_tms.pdf');
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      const error = err as AxiosError<ApiResponse>;
      setError(error.response?.data?.message || 'Erreur téléchargement.');
    }
  }, []);

  const initiatePayment = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.post<ApiResponse<{ checkoutUrl: string; invoiceToken: string }>>('/payment/create');
      if (data.data?.checkoutUrl) {
        window.location.href = data.data.checkoutUrl;
      }
      return data.data;
    } catch (err) {
      const error = err as AxiosError<ApiResponse>;
      setError(error.response?.data?.message || 'Erreur initiation paiement.');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchPayments = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const { data } = await api.get<ApiResponse<{ payments: Payment[] }>>(`/member/payments?page=${page}`);
      return data;
    } catch { /* ignore */ } finally {
      setLoading(false);
    }
  }, []);

  return {
    member, loading, error,
    fetchProfile, fetchCard, downloadCard, initiatePayment, fetchPayments,
  };
};

// ========================
// HOOK ADMIN
// ========================

export const useAdmin = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = useCallback(async (): Promise<AdminStats | null> => {
    setLoading(true);
    try {
      const { data } = await api.get<ApiResponse<AdminStats>>('/admin/statistics');
      return data.data || null;
    } catch (err) {
      const error = err as AxiosError<ApiResponse>;
      setError(error.response?.data?.message || 'Erreur chargement statistiques.');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchMembers = useCallback(async (params?: {
    page?: number; limit?: number; search?: string; status?: string;
  }) => {
    setLoading(true);
    try {
      const query = new URLSearchParams();
      if (params?.page) query.set('page', String(params.page));
      if (params?.limit) query.set('limit', String(params.limit));
      if (params?.search) query.set('search', params.search);
      if (params?.status) query.set('status', params.status);
      const { data } = await api.get(`/admin/members?${query}`);
      return data;
    } catch (err) {
      const error = err as AxiosError<ApiResponse>;
      setError(error.response?.data?.message || 'Erreur chargement membres.');
    } finally {
      setLoading(false);
    }
  }, []);

  const suspendMember = useCallback(async (memberId: string) => {
    try {
      await api.put(`/admin/members/${memberId}/suspend`);
      return { success: true };
    } catch (err) {
      const error = err as AxiosError<ApiResponse>;
      return { success: false, error: error.response?.data?.message };
    }
  }, []);

  const reactivateMember = useCallback(async (memberId: string) => {
    try {
      await api.put(`/admin/members/${memberId}/reactivate`);
      return { success: true };
    } catch (err) {
      const error = err as AxiosError<ApiResponse>;
      return { success: false, error: error.response?.data?.message };
    }
  }, []);

  const deleteMember = useCallback(async (memberId: string) => {
    try {
      await api.delete(`/admin/members/${memberId}`);
      return { success: true };
    } catch (err) {
      const error = err as AxiosError<ApiResponse>;
      return { success: false, error: error.response?.data?.message };
    }
  }, []);

  const regenerateCard = useCallback(async (memberId: string) => {
    try {
      const { data } = await api.post(`/card/regenerate/${memberId}`);
      return { success: true, data: data.data };
    } catch (err) {
      const error = err as AxiosError<ApiResponse>;
      return { success: false, error: error.response?.data?.message };
    }
  }, []);

  const fetchPayments = useCallback(async (params?: { page?: number; status?: string }) => {
    setLoading(true);
    try {
      const query = new URLSearchParams();
      if (params?.page) query.set('page', String(params.page));
      if (params?.status) query.set('status', params.status);
      const { data } = await api.get(`/admin/payments?${query}`);
      return data;
    } catch { return null; } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading, error,
    fetchStats, fetchMembers, suspendMember, reactivateMember,
    deleteMember, regenerateCard, fetchPayments,
  };
};

// ========================
// HOOK AI CHAT
// ========================

export const useAIChat = () => {
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([
    { role: 'assistant', content: 'Bonjour ! Je suis l\'assistant de Touba Mbacké Santé. Comment puis-je vous aider aujourd\'hui ?' },
  ]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const sendMessage = useCallback(async (content: string) => {
    setMessages((prev) => [...prev, { role: 'user', content }]);
    setLoading(true);
    try {
      const { data } = await api.post<ApiResponse<{ response: string; sessionId: string }>>('/ai/chat', {
        message: content,
        sessionId,
      });
      if (data.data) {
        setMessages((prev) => [...prev, { role: 'assistant', content: data.data!.response }]);
        if (!sessionId) setSessionId(data.data.sessionId);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Désolé, je rencontre un problème technique. Réessayez dans quelques instants.' },
      ]);
    } finally {
      setLoading(false);
    }
  }, [sessionId]);

  return { messages, loading, sendMessage };
};
