import { useMutation, useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { api } from '../services/api';
import { useAuthStore, type User } from '../store/authStore';
import { useNavigate } from 'react-router';

const getApiError = (error: unknown, fallback: string) =>
  (error as { response?: { data?: { message?: string } } })?.response?.data?.message || fallback;

export const useCurrentUser = () => {
  const setUser = useAuthStore((state) => state.setUser);

  return useQuery({
    queryKey: ['currentUser'],
    queryFn: async () => {
      const { data } = await api.get<User>('/auth/me');
      setUser(data);
      return data;
    },
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
};

export const useLogin = (redirectTo = '/dashboard') => {
  const setUser = useAuthStore((state) => state.setUser);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async (credentials: Record<string, string>) => {
      const { data } = await api.post('/auth/login', credentials);
      return data;
    },
    onSuccess: (data) => {
      setUser(data.user);
      toast.success(data.message || 'Logged in successfully');
      navigate(redirectTo, { replace: true });
    },
    onError: (error) => {
      toast.error(getApiError(error, 'Login failed'));
    },
  });
};


export const useRegister = (onSuccessCallback?: () => void) => {
  return useMutation({
    mutationFn: async (payload: Record<string, unknown>) => {
      const { data } = await api.post('/auth/register', payload);
      return data;
    },
    onSuccess: (data) => {
      toast.success(data.message || 'Registered! Check your email to verify.');
      onSuccessCallback?.();
    },
    onError: (error) => {
      toast.error(getApiError(error, 'Registration failed'));
    },
  });
};

export const useVerifyEmail = () => {
  return useMutation({
    mutationFn: async (token: string) => {
      const { data } = await api.post('/auth/verify-email', { token });
      return data;
    },
    onSuccess: (data) => {
      toast.success(data.message || 'Email verified successfully');
    },
    onError: (error) => {
      toast.error(getApiError(error, 'Email verification failed'));
    },
  });
};

export const useLogout = () => {
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async () => {
      await api.post('/auth/logout');
    },
    onSuccess: () => {
      logout();
      toast.success('Logged out');
      navigate('/login');
    },
    onError: (error) => {
      toast.error(getApiError(error, 'Logout failed'));
    },
  });
};