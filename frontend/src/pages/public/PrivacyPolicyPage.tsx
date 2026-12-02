import { Link } from 'react-router';
import { motion } from 'framer-motion';
import {
  Shield,
  Database,
  Lock,
  UserCheck,
  Share2,
  Mail,
} from 'lucide-react';
import { PublicNavbar } from '../../components/public/PublicNavbar';
import Footer from '../../components/public/Footer';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const DATA_SECTIONS = [
  {
    icon: Database,
    title: '1. Information We Collect',
    items: [
      {
        label: 'Public Browsing (No Account Required):',
        text: 'You can browse, filter, and download ZIMSEC O-Level and A-Level past papers, marking schemes, topical questions, and revision guides without registering or providing personal details.',
      },
      {
        label: 'Account & Profile Information:',
        text: 'When you create an account to take self-paced courses or book a tutor, we collect your name, email address, encrypted password hash, and account role (Student, Teacher, or Administrator).',
      },
      {
        label: 'Learning & Tutoring Activity:',
        text: 'When you use interactive features, we store your MCQ quiz attempts, scores, course progress, and 1-on-1 tutor booking requests (subject, academic level, preferred date/time, and session notes).',
      },
      {
        label: 'Contact Inquiries:',
        text: 'When you submit our Contact Us form, we collect your name, email address, optional phone/WhatsApp number, and message solely to respond to your inquiry.',
      },
    ],
  },
  {
    icon: UserCheck,
    title: '2. How We Use Your Information',
    items: [
      {
        label: 'Delivering Educational Services:',
        text: 'To authenticate your account, grade multiple-choice quizzes, display your past quiz results, and coordinate 1-on-1 ZIMSEC tutoring sessions.',
      },
      {
        label: 'Platform Integrity & Security:',
        text: 'To verify email addresses, prevent spam or unauthorized uploads, and enforce role-based permissions for teachers and administrators.',
      },
      {
        label: 'Support & Communication:',
        text: 'To reply to your questions, confirm tutor booking statuses, and send essential account verification messages.',
      },
    ],
  },
  {
    icon: Share2,
    title: '3. Third-Party Services & Data Sharing',
    items: [
      {
        label: 'No Sale of Personal Data:',
        text: 'SCILAND HUB never sells, rents, or trades student or teacher personal information to third parties or advertisers.',
      },
      {
        label: 'Essential Infrastructure Providers:',
        text: 'We rely on trusted infrastructure to host our database, store uploaded study PDFs securely, and deliver Contact Us form submissions (via Web3Forms) to our support inbox.',
      },
    ],
  },
  {
    icon: Lock,
    title: '4. Data Security & Retention',
    items: [
      {
        label: 'Protection Measures:',
        text: 'Passwords are hashed before storage, and active sessions use HTTP-only cookies to help protect credentials against unauthorized browser script access.',
      },
      {
        label: 'Your Choices & Account Deletion:',
        text: 'You may update your profile details, review your quiz and booking records, or request deletion of your account and associated personal data by contacting us directly.',
      },
    ],
  },
];

export const PrivacyPolicyPage = () => {
  useDocumentTitle('Privacy Policy');

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <PublicNavbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-2.5"
        >
          <div className="inline-flex items-center gap-2">
            <span className="badge badge-brand">Legal</span>
            <span className="text-xs text-slate-500">Last updated: December 2026</span>
          </div>
          <h1 className="heading-1 text-2xl sm:text-3xl flex items-center gap-2.5">
            <Shield className="w-7 h-7 text-brand-600 shrink-0" />
            <span>Privacy Policy</span>
          </h1>
          <p className="text-muted text-sm sm:text-base leading-relaxed">
            SCILAND HUB is committed to protecting the privacy of ZIMSEC students, teachers, and
            parents across Zimbabwe. This policy explains what information we collect, why we
            collect it, and how it is safeguarded.
          </p>
        </motion.div>

        {/* Policy Sections */}
        <div className="space-y-5">
          {DATA_SECTIONS.map(({ icon: Icon, title, items }) => (
            <section key={title} className="card space-y-4">
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <h2 className="font-semibold text-slate-900 text-base">{title}</h2>
              </div>

              <ul className="space-y-3 text-sm text-slate-600 leading-relaxed">
                {items.map((item) => (
                  <li key={item.label}>
                    <span className="font-semibold text-slate-800">{item.label} </span>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* Related Policies & Contact */}
        <section className="card space-y-3 text-sm text-slate-600 leading-relaxed">
          <h2 className="font-semibold text-slate-900 text-base">5. Cookies &amp; Contact</h2>
          <p>
            For details on the strictly necessary authentication cookies and browser storage used on
            this platform, please review our{' '}
            <Link to="/cookie-policy" className="text-brand-600 font-medium hover:underline">
              Cookie Policy
            </Link>
            .
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
            <span>Have a privacy question or data deletion request?</span>
            <Link to="/contact" className="btn-secondary text-xs py-2 px-3.5">
              <Mail className="w-3.5 h-3.5" />
              <span>Contact Us</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicyPage;