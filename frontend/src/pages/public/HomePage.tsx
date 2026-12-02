import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  FileText,
  GraduationCap,
  Layers,
  Loader2,
} from 'lucide-react';
import { PublicNavbar } from '../../components/public/PublicNavbar';
import type { AcademicLevel, ResourceType, Subject } from '../../types/types';
import { Link, useNavigate } from 'react-router';
import { useAuthStore } from '../../store/authStore';
import { getProtectedDestination } from '../../ultis/authRedirect';
import Footer from '../../components/public/Footer';
import { useCurrentUser } from '../../hooks/useAuth';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';


interface QuickAccessCard {
  title: string;
  description: string;
  type: ResourceType;
  icon: React.ElementType;
  levels?: AcademicLevel[];
}

const QUICK_CARDS: QuickAccessCard[] = [
  {
    title: 'Revision Guides',
    description: 'Concise syllabus notes structured by level and subject.',
    type: 'note',
    icon: BookOpen,
    levels: ['O-Level', 'A-Level'],
  },
  {
    title: 'Topical Papers',
    description: 'Topic-by-topic revision questions with linked marking schemes.',
    type: 'revision_question',
    icon: Layers,
    levels: ['O-Level', 'A-Level'],
  },
  {
    title: 'Past Papers',
    description: 'Exam papers organized by level, subject, and year with marking schemes.',
    type: 'past_paper',
    icon: FileText,
  },
];

export const HomePage = () => {

  useDocumentTitle('ZIMSEC Past Papers, Notes & Courses')
  
  const { isLoading } = useCurrentUser();

  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const openFilteredCatalog = (params: {
    type?: ResourceType;
    level?: AcademicLevel;
    subject?: Subject;
  }) => {
    const query = new URLSearchParams();
    if (params.type) query.set('type', params.type);
    if (params.level) query.set('level', params.level);
    if (params.subject) query.set('subject', params.subject);
    navigate(`/explore?${query.toString()}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-brand-600 animate-spin" />
      </div>
    );
  }  

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <PublicNavbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="hero-section">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-7 space-y-5"
          >
            <span className="badge badge-brand">SCILAND STEM Revision & Tutoring</span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
              Jump straight to your level, subject, and exam papers.
            </h1>
            <p className="text-slate-600 text-base sm:text-lg max-w-2xl">
              Browse O-Level and A-Level revision guides, topical questions, past papers, and
              marking schemes in Mathematics, Physics, Chemistry, and Computer Science.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => openFilteredCatalog({ type: 'note', level: 'O-Level' })}
                className="btn-primary w-auto px-5"
              >
                <span>O-Level Guides</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => openFilteredCatalog({ type: 'note', level: 'A-Level' })}
                className="btn-secondary px-5 py-2.5"
              >
                <span>A-Level Guides</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Subjects & Tutoring Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08 }}
            className="lg:col-span-5 card space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-semibold text-slate-900">Core SCILAND Subjects</h2>
                <p className="text-xs text-slate-500">Click any subject to filter resources</p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
                <Link
                    to={getProtectedDestination('/dashboard/courses', isAuthenticated)}
                    className="btn-primary text-xs py-2"
                >
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>Self-Paced Courses</span>
                </Link>
                <Link
                    to={getProtectedDestination('/dashboard/bookings', isAuthenticated)}
                    className="btn-secondary text-xs py-2"
                >
                    <CalendarClock className="w-3.5 h-3.5" />
                    <span>Book a Tutor</span>
                </Link>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <CalendarClock className="w-4 h-4 text-brand-600" />
                1-on-1 tutor sessions available in dashboard
              </span>
              <Link to="/register" className="font-semibold text-brand-600 hover:underline">
                Create account
              </Link>
            </div>
          </motion.div>
        </section>

        {/* Direct Level & Paper Sections */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 pb-16 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {QUICK_CARDS.map(({ title, description, type, icon: Icon, levels }) => (
              <div key={title} className="card flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-slate-900 text-base">{title}</h3>
                  <p className="text-sm text-slate-500">{description}</p>
                </div>

                {levels ? (
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    {levels.map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => openFilteredCatalog({ type, level: lvl })}
                        className="btn-secondary text-xs py-2"
                      >
                        <span>{lvl}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => openFilteredCatalog({ type })}
                    className="btn-secondary text-xs py-2 w-full"
                  >
                    <span>Browse All Past Papers</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};