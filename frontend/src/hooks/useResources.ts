import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { api } from '../services/api';
import type { AcademicLevel, Resource, ResourceType, Subject } from '../types/types';

export interface ResourceFilters {
  level?: AcademicLevel | '';
  subject?: Subject | '';
  type?: ResourceType | '';
  year?: string;
  search?: string;
}

const getApiError = (error: unknown, fallback: string) =>
  (error as { response?: { data?: { message?: string } } })?.response?.data?.message || fallback;

export const useResources = (filters: ResourceFilters = {}) => {
  return useQuery({
    queryKey: ['resources', filters],
    queryFn: async () => {
      const params = Object.fromEntries(
        Object.entries(filters).filter(([, v]) => v !== '' && v !== undefined)
      );
      const { data } = await api.get<{ success: boolean; data: Resource[] }>('/resources', { params });
      return data.data;
    },
  });
};

export const useUploadResource = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      const { data } = await api.post('/resources', formData);
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['resources'] });
      toast.success(data.message || 'Resource uploaded');
      onSuccess?.();
    },
    onError: (error) => {
      toast.error(getApiError(error, 'Upload failed'));
    },
  });
};

export const useDeleteResource = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { data } = await api.delete(`/resources/${id}`);
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['resources'] });
      toast.success(data.message || 'Resource deleted');
    },
    onError: (error) => {
      toast.error(getApiError(error, 'Delete failed'));
    },
  });
};