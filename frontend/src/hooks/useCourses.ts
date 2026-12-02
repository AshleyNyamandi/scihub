import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { api } from '../services/api';
import type {
  AcademicLevel,
  CourseDetail,
  CourseSummary,
  QuizAttempt,
  QuizQuestionBreakdown,
  Subject,
} from '../types/types';

const getApiError = (error: unknown, fallback: string) =>
  (error as { response?: { data?: { message?: string } } })?.response?.data?.message || fallback;

export const useCourses = (filters: { level?: AcademicLevel | ''; subject?: Subject | '' } = {}) =>
  useQuery({
    queryKey: ['courses', filters],
    queryFn: async () => {
      const params = Object.fromEntries(
        Object.entries(filters).filter(([, v]) => v !== '' && v !== undefined)
      );
      const { data } = await api.get<{ success: boolean; data: CourseSummary[] }>('/courses', {
        params,
      });
      return data.data;
    },
  });

export const useCourseDetail = (courseId: string) =>
  useQuery({
    queryKey: ['course', courseId],
    enabled: Boolean(courseId),
    queryFn: async () => {
      const { data } = await api.get<{
        success: boolean;
        data: { course: CourseDetail; attempts: QuizAttempt[] };
      }>(`/courses/${courseId}`);
      return data.data;
    },
  });

export const useCreateCourse = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Record<string, unknown>) => {
      const { data } = await api.post('/courses', payload);
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['courses'] });
      toast.success(data.message || 'Course published');
      onSuccess?.();
    },
    onError: (err) => toast.error(getApiError(err, 'Failed to create course')),
  });
};

export const useSubmitQuiz = (courseId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (answers: number[]) => {
      const { data } = await api.post<{
        success: boolean;
        message: string;
        data: { attempt: QuizAttempt; breakdown: QuizQuestionBreakdown[] };
      }>(`/courses/${courseId}/submit`, { answers });
      return data.data;
    },
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ['course', courseId] });
      toast.success(
        `Scored ${result.attempt.score}/${result.attempt.totalQuestions} (${result.attempt.percentage}%)`
      );
    },
    onError: (err) => toast.error(getApiError(err, 'Could not submit quiz')),
  });
};