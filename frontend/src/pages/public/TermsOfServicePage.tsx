import React from 'react';
import { Link } from 'react-router';
import { motion } from 'framer-motion';
import {
  FileText,
  BookOpen,
  UserCheck,
  CalendarCheck,
  ShieldAlert,
  Scale,
  Mail,
} from 'lucide-react';
import { PublicNavbar } from '../../components/public/PublicNavbar';
import Footer from '../../components/public/Footer';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const TERMS_SECTIONS = [
  {
    icon: BookOpen,
    title: '1. Educational Use & ZIMSEC Study Materials',
    items: [
      {
        label: 'Personal & Classroom Study:',
        text: 'Revision guides, topical questions, past examination papers, and marking schemes available on SCILAND HUB are provided for personal revision, teaching, and non-commercial educational use.',
      },
      {
        label: 'No Unauthorized Redistribution:',
        text: 'You may download materials for offline study, but you may not scrape, repackage, or resell SCILAND HUB course content, quizzes, or compiled study packs for commercial gain.',
      },
      {
        label: 'Independent Study Platform:',
        text: 'SCILAND HUB is an independent educational support platform designed to help students prepare for Zimbabwe School Examinations Council (ZIMSEC) O-Level and A-Level assessments.',
      },
    ],
  },
  {
    icon: UserCheck,
    title: '2. User Accounts & Role Responsibilities',
    items: [
      {
        label: 'Accurate Registration:',
        text: 'You agree to provide accurate details when creating an account, keep your login credentials confidential, and notify us promptly if you suspect unauthorized account access.',
      },
      {
        label: 'Instructor & Uploader Standards:',
        text: 'Teachers and administrators who publish lessons, multiple-choice quizzes, or study resources warrant that their materials are accurate, syllabus-aligned, and free of infringing content.',
      },
      {
        label: 'Account Suspension:',
        text: 'We reserve the right to suspend or terminate accounts that attempt to bypass quiz security, upload harmful files, or disrupt platform availability.',
      },
    ],
  },
  {
    icon: CalendarCheck,
    title: '3. 1-on-1 Tutor Bookings & Courses',
    items: [
      {
        label: 'Session Scheduling:',
        text: 'Tutor booking requests are subject to tutor confirmation. Students and tutors should communicate any rescheduling or cancellation changes with reasonable advance notice.',
      },
      {
        label: 'Self-Paced Quizzes:',
        text: 'Automated quiz scores and explanations are provided as study feedback to guide exam preparation and do not constitute official academic certification.',
      },
    ],
  },
  {
    icon: ShieldAlert,
    title: '4. Disclaimers & Limitation of Liability',
    items: [
      {
        label: 'Study Aid Basis:',
        text: 'While we strive to keep notes, worked solutions, and marking schemes accurate and up to date, SCILAND HUB provides all resources "as is" without guarantees of specific examination grades.',
      },
      {
        label: 'Service Availability:',
        text: 'We aim for uninterrupted access but are not liable for temporary downtime caused by maintenance, network outages, or third-party infrastructure disruptions.',
      },
    ],
  },
  {
    icon: Scale,
    title: '5. Governing Law & Updates to Terms',
    items: [
      {
        label: 'Applicable Law:',
        text: 'These Terms of Service are governed by and construed in accordance with the laws of the Republic of Zimbabwe.',
      },
      {
        label: 'Changes to These Terms:',
        text: 'We may update these terms as new platform features are introduced. Continued use of SCILAND HUB after updates take effect constitutes acceptance of the revised terms.',
      },
    ],
  },
];

export const TermsOfServicePage: React.FC = () => {
  useDocumentTitle('Terms of Service');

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
            <FileText className="w-7 h-7 text-brand-600 shrink-0" />
            <span>Terms of Service</span>
          </h1>
          <p className="text-muted text-sm sm:text-base leading-relaxed">
            By accessing or using SCILAND HUB to browse ZIMSEC revision resources, take self-paced
            courses, or book 1-on-1 tutoring sessions, you agree to the following terms and
            conditions.
          </p>
        </motion.div>

        {/* Terms Sections */}
        <div className="space-y-5">
          {TERMS_SECTIONS.map(({ icon: Icon, title, items }) => (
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
          <h2 className="font-semibold text-slate-900 text-base">6. Related Policies &amp; Support</h2>
          <p>
            Please also review our{' '}
            <Link to="/privacy-policy" className="text-brand-600 font-medium hover:underline">
              Privacy Policy
            </Link>{' '}
            and{' '}
            <Link to="/cookie-policy" className="text-brand-600 font-medium hover:underline">
              Cookie Policy
            </Link>{' '}
            to understand how we handle account information and session storage.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
            <span>Questions about these Terms of Service?</span>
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

export default TermsOfServicePage;