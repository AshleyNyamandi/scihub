import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { Cookie, ShieldCheck, KeyRound, SlidersHorizontal, Mail } from 'lucide-react';
import { PublicNavbar } from '../../components/public/PublicNavbar';
import Footer from '../../components/public/Footer';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const COOKIE_CATEGORIES = [
  {
    icon: KeyRound,
    title: 'Strictly Necessary Authentication Cookies',
    badge: 'Required for Accounts',
    description:
      'When you sign in to book a tutor or take self-paced MCQ courses, SCILAND HUB sets secure, HTTP-only cookies (such as accessToken and refreshToken). These keep your session active, verify your role (Student, Teacher, or Administrator), and protect your account against unauthorized access.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Functional Storage & Session Preferences',
    badge: 'Functional',
    description:
      'We use browser local storage to keep your signed-in state synchronized across open browser tabs and remember basic interface states so you do not lose progress while navigating between lessons, quizzes, and bookings.',
  },
  {
    icon: ShieldCheck,
    title: 'No Advertising or Cross-Site Tracking Cookies',
    badge: 'Zero Ad Trackers',
    description:
      'Browsing ZIMSEC past papers, revision guides, and topical questions on SCILAND HUB does not require an account and does not load third-party advertising networks or behavioral tracking cookies.',
  },
];

export const CookiePolicyPage = () => {
  useDocumentTitle('Cookie Policy');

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
            <Cookie className="w-7 h-7 text-brand-600 shrink-0" />
            <span>Cookie Policy</span>
          </h1>
          <p className="text-muted text-sm sm:text-base leading-relaxed">
            This Cookie Policy explains how SCILAND HUB uses cookies and browser storage when you
            browse ZIMSEC study materials, enroll in self-paced courses, or schedule 1-on-1 tutoring.
          </p>
        </motion.div>

        {/* Overview Card */}
        <section className="card space-y-3 text-sm text-slate-600 leading-relaxed">
          <h2 className="font-semibold text-slate-900 text-base">1. What Are Cookies?</h2>
          <p>
            Cookies are small text files stored by your web browser when you visit a website. They
            allow web applications to recognize your active session, maintain security, and remember
            essential preferences between page loads.
          </p>
          <p>
            You can browse and download all public ZIMSEC past papers, marking schemes, topical
            questions, and revision guides on SCILAND HUB freely without creating an account.
          </p>
        </section>

        {/* Categories */}
        <section className="space-y-4">
          <h2 className="font-semibold text-slate-900 text-base px-1">
            2. How SCILAND HUB Uses Cookies &amp; Storage
          </h2>

          <div className="space-y-4">
            {COOKIE_CATEGORIES.map(({ icon: Icon, title, badge, description }) => (
              <div key={title} className="card space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-semibold text-slate-900 text-sm sm:text-base">{title}</h3>
                  </div>
                  <span className="badge badge-neutral">{badge}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Cookie Table
        <section className="card space-y-4">
          <h2 className="font-semibold text-slate-900 text-base">3. Summary of Storage Used</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                  <th className="py-2.5 pr-4">Name / Key</th>
                  <th className="py-2.5 pr-4">Type</th>
                  <th className="py-2.5 pr-4">Purpose</th>
                  <th className="py-2.5">Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                <tr>
                  <td className="py-3 pr-4 font-mono text-xs text-slate-800">accessToken</td>
                  <td className="py-3 pr-4">HTTP-Only Cookie</td>
                  <td className="py-3 pr-4">Authenticates signed-in API requests</td>
                  <td className="py-3">Short-lived session</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-mono text-xs text-slate-800">refreshToken</td>
                  <td className="py-3 pr-4">HTTP-Only Cookie</td>
                  <td className="py-3 pr-4">Renews expired access tokens seamlessly</td>
                  <td className="py-3">Up to 7 days</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-mono text-xs text-slate-800">auth-storage</td>
                  <td className="py-3 pr-4">Local Storage</td>
                  <td className="py-3 pr-4">Keeps UI login state synced across tabs</td>
                  <td className="py-3">Cleared on logout</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section> */}

        {/* Managing Cookies & Contact */}
        <section className="card space-y-3 text-sm text-slate-600 leading-relaxed">
          <h2 className="font-semibold text-slate-900 text-base">
            3. Managing or Clearing Cookies
          </h2>
          <p>
            You can clear or block cookies at any time through your browser settings. Please note
            that blocking strictly necessary cookies will prevent you from staying signed in to
            access self-paced courses, MCQ quiz attempts, or tutor bookings.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
            <span>Questions about how we handle session data?</span>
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

export default CookiePolicyPage;