import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { api } from '../services/api';
import type { Booking, BookingStatus, Subject, UserRole } from '../types/types';

const getApiError = (error: unknown, fallback: string) =>
  (error as { response?: { data?: { message?: string } } })?.response?.data?.message || fallback;

export interface TutorSummary {
  _id: string;
  name: string;
  email: string;
  bio?: string;
  enrolledSubjects?: Subject[];
}

export const useTutors = () =>
  useQuery({
    queryKey: ['tutors'],
    queryFn: async () => {
      const { data } = await api.get<{ success: boolean; data: TutorSummary[] }>('/bookings/tutors');
      return data.data;
    },
  });

export const useBookings = () =>
  useQuery({
    queryKey: ['bookings'],
    queryFn: async () => {
      const { data } = await api.get<{ success: boolean; data: Booking[] }>('/bookings');
      return data.data;
    },
  });

export const useCreateBooking = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: {
      teacherId: string;
      subject: Subject;
      scheduledAt: string;
      durationMinutes: number;
      notes?: string;
    }) => {
      const { data } = await api.post('/bookings', payload);
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
      toast.success(data.message || 'Tutor session requested');
      onSuccess?.();
    },
    onError: (err) => toast.error(getApiError(err, 'Failed to create booking')),
  });
};

export const useUpdateBooking = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      ...payload
    }: {
      id: string;
      status?: BookingStatus;
      meetingLink?: string;
    }) => {
      const { data } = await api.put(`/bookings/${id}`, payload);
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
      toast.success(data.message || 'Booking updated');
    },
    onError: (err) => toast.error(getApiError(err, 'Failed to update booking')),
  });
};

/* --- Admin Hooks --- */
export interface AdminAnalytics {
  users: { students: number; teachers: number; admins: number; total: number };
  resources: { total: number; bySubject: { _id: string; count: number }[] };
  bookings: { total: number; byStatus: { _id: string; count: number }[] };
}

export interface AdminUserItem {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  isVerified: boolean;
  createdAt: string;
}

export const useAdminAnalytics = () =>
  useQuery({
    queryKey: ['adminAnalytics'],
    queryFn: async () => {
      const { data } = await api.get<{ success: boolean; data: AdminAnalytics }>('/admin/analytics');
      return data.data;
    },
  });

export const useAdminUsers = (search = '', role = '') =>
  useQuery({
    queryKey: ['adminUsers', search, role],
    queryFn: async () => {
      const params: Record<string, string> = {};
      if (search) params.search = search;
      if (role) params.role = role;
      const { data } = await api.get<{ success: boolean; data: AdminUserItem[] }>('/admin/users', { params });
      return data.data;
    },
  });

export const useUpdateUserRole = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, role }: { id: string; role: UserRole }) => {
      const { data } = await api.put(`/admin/users/${id}/role`, { role });
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['adminUsers'] });
      queryClient.invalidateQueries({ queryKey: ['adminAnalytics'] });
      toast.success(data.message || 'Role updated');
    },
    onError: (err) => toast.error(getApiError(err, 'Failed to update role')),
  });
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { data } = await api.delete(`/admin/users/${id}`);
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['adminUsers'] });
      queryClient.invalidateQueries({ queryKey: ['adminAnalytics'] });
      toast.success(data.message || 'User removed');
    },
    onError: (err) => toast.error(getApiError(err, 'Failed to delete user')),
  });
};