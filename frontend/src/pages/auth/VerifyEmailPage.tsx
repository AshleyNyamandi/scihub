import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { useVerifyEmail } from '../../hooks/useAuth';
import { Link, useSearchParams } from 'react-router';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export const VerifyEmailPage = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const { mutate, isPending, isSuccess, isError, error } = useVerifyEmail();

  useDocumentTitle('Verify Email')

  useEffect(() => {
    if (token) mutate(token);
  }, [token, mutate]);

  return (
    <div className="page-container">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="auth-card text-center"
      >
        {isPending && (
          <div className="space-y-3 py-6">
            <Loader2 className="w-10 h-10 text-brand-600 animate-spin mx-auto" />
            <h2 className="heading-1">Verifying Email...</h2>
            <p className="text-muted">Please wait while we activate your account.</p>
          </div>
        )}

        {isSuccess && (
          <div className="space-y-4 py-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
            <h2 className="heading-1">Email Verified!</h2>
            <p className="text-muted">Your account is active and ready for revision.</p>
            <Link to="/login" className="btn-primary inline-flex">
              Continue to Login
            </Link>
          </div>
        )}

        {(isError || !token) && (
          <div className="space-y-4 py-4">
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
            <h2 className="heading-1">Verification Failed</h2>
            <p className="text-muted">
              {(error as any)?.response?.data?.message || 'Invalid or missing verification link.'}
            </p>
            <Link to="/register" className="btn-primary inline-flex">
              Back to Registration
            </Link>
          </div>
        )}
      </motion.div>
    </div>
  );
};