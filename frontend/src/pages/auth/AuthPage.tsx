import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, useLocation } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, BookOpen, Loader2 } from 'lucide-react';
import { FormInput } from '../../components/ui/FormInput';
import { useLogin, useRegister } from '../../hooks/useAuth';
import { useAuthStore } from '../../store/authStore';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const SUBJECTS = ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'];

const INITIAL_FORM_STATE = {
  name: '',
  email: '',
  password: '',
  role: 'student',
  enrolledSubjects: [] as string[],
};

export const AuthPage = ({ initialMode = 'login' } : { initialMode?: 'login' | 'register' }) => {

  useDocumentTitle(initialMode === 'login' ? 'Sign In' : 'Create Account')
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);

  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const fromState = (location.state as { from?: { pathname?: string; search?: string } } | null)?.from;
  const fallbackPath = fromState?.pathname ? `${fromState.pathname}${fromState.search || ''}` : '/dashboard';
  const redirectTarget = searchParams.get('redirect') || fallbackPath;

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTarget, { replace: true });
    }
  }, [isAuthenticated, navigate, redirectTarget]);

  const loginMutation = useLogin(redirectTarget);
  const registerMutation = useRegister(() => {
    setFormData(INITIAL_FORM_STATE);
  });

  const isPending = loginMutation.isPending || registerMutation.isPending;

  const handleSubjectToggle = (subject: string) => {
    setFormData((prev) => ({
      ...prev,
      enrolledSubjects: prev.enrolledSubjects.includes(subject)
        ? prev.enrolledSubjects.filter((s) => s !== subject)
        : [...prev.enrolledSubjects, subject],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      loginMutation.mutate({ email: formData.email, password: formData.password });
    } else {
      registerMutation.mutate(formData);
    }
  };

  return (
    <div className="page-container">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="auth-card"
      >
        <div className="text-center space-y-1.5">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-50 text-brand-600 mb-2">
            <BookOpen className="w-6 h-6" />
          </div>
          <h1 className="heading-1">
            {mode === 'login' ? 'Welcome Back' : 'Create SCILAND Account'}
          </h1>
          <p className="text-muted">
            {mode === 'login'
              ? 'Sign in for self-paced courses, MCQ quizzes, and tutor bookings'
              : 'Create a free account to track quiz scores and book tutors'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <AnimatePresence mode="popLayout">
            {mode === 'register' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-4 overflow-hidden"
              >
                <FormInput
                  id="name"
                  label="Full Name"
                  icon={User}
                  type="text"
                  required
                  placeholder="Tendai Moyo"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />

                <div className="form-group">
                  <label className="form-label">I am registering as a</label>
                  <select
                    className="form-select"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  >
                    <option value="student">Student</option>
                    <option value="teacher">Teacher / Tutor</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Subjects</label>
                  <div className="grid grid-cols-2 gap-2">
                    {SUBJECTS.map((subj) => {
                      const active = formData.enrolledSubjects.includes(subj);
                      return (
                        <button
                          key={subj}
                          type="button"
                          onClick={() => handleSubjectToggle(subj)}
                          className={`text-xs py-2 px-3 rounded-lg border text-left font-medium transition-colors ${
                            active
                              ? 'bg-brand-50 border-brand-600 text-brand-700'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {subj}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <FormInput
            id="email"
            label="Email Address"
            icon={Mail}
            type="email"
            required
            placeholder="you@example.co.zw"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />

          <FormInput
            id="password"
            label="Password"
            icon={Lock}
            type="password"
            required
            placeholder="••••••••"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />

          <button type="submit" disabled={isPending} className="btn-primary">
            {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="text-center text-sm text-slate-600 pt-2 border-t border-slate-100">
          {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <button
            type="button"
            onClick={() => {
              loginMutation.reset();
              registerMutation.reset();
              setFormData(INITIAL_FORM_STATE);
              setMode(mode === 'login' ? 'register' : 'login');
            }}
            className="font-semibold text-brand-600 hover:text-brand-700"
          >
            {mode === 'login' ? 'Sign up' : 'Sign in'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};