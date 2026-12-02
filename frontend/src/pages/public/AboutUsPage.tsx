import { Link } from 'react-router';
import { motion } from 'framer-motion';
import {
  BookOpen,
  GraduationCap,
  CheckCircle2,
  Users,
  Target,
  ArrowRight,
  Layers,
  Award,
} from 'lucide-react';
import { PublicNavbar } from '../../components/public/PublicNavbar';
import Footer from '../../components/public/Footer';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const CORE_PILLARS = [
  {
    icon: BookOpen,
    title: 'Open-Access ZIMSEC Materials',
    description:
      'Every student across Zimbabwe deserves free, organized access to O-Level and A-Level past papers, marking schemes, topical questions, and syllabus-aligned revision guides.',
  },
  {
    icon: CheckCircle2,
    title: 'Interactive Self-Paced Mastery',
    description:
      'Structured lessons paired with auto-graded multiple-choice questions and step-by-step explanations help learners pinpoint weak topics before examination day.',
  },
  {
    icon: Users,
    title: '1-on-1 Dedicated STEM Tutoring',
    description:
      'Direct booking with experienced ZIMSEC Mathematics, Physics, Chemistry, and Computer Science educators for tailored exam preparation and practical guidance.',
  },
];

const SUBJECT_FOCUS = [
  {
    name: 'Mathematics',
    levels: 'O-Level & A-Level',
    detail: 'Pure Mathematics, Mechanics, Statistics, and foundational syllabus problem sets.',
  },
  {
    name: 'Physics',
    levels: 'O-Level & A-Level',
    detail: 'Structured theory notes, worked numerical problems, and marking scheme breakdowns.',
  },
  {
    name: 'Chemistry',
    levels: 'O-Level & A-Level',
    detail: 'Physical, Inorganic, and Organic Chemistry revision guides and topical drills.',
  },
  {
    name: 'Computer Science',
    levels: 'O-Level & A-Level',
    detail: 'Algorithms, programming concepts, data structures, and systems theory.',
  },
];

export const AboutUsPage = () => {
  useDocumentTitle('About Us');

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <PublicNavbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-12">
        {/* Hero Header */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-3xl space-y-3"
        >
          <span className="badge badge-brand">About SCILAND HUB</span>
          <h1 className="heading-1 text-2xl sm:text-4xl leading-tight">
            Built to Help ZIMSEC STEM Students Revise Smarter and Excel
          </h1>
          <p className="text-muted text-sm sm:text-base leading-relaxed">
            SCILAND HUB brings together syllabus-structured ZIMSEC O-Level and A-Level resources,
            auto-graded practice quizzes, and personalized 1-on-1 tutoring in one accessible
            learning platform for students and teachers across Zimbabwe.
          </p>
        </motion.section>

        {/* Mission & Story Card */}
        <section className="card grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3 text-sm text-slate-600 leading-relaxed">
            <div className="flex items-center gap-2 text-brand-600 font-semibold text-xs uppercase tracking-wider">
              <Target className="w-4 h-4" />
              <span>Our Mission</span>
            </div>
            <h2 className="font-semibold text-slate-900 text-lg sm:text-xl">
              Removing Barriers Between Students and Quality Exam Preparation
            </h2>
            <p>
              Preparing for ZIMSEC examinations often means hunting through scattered folders for
              matching marking schemes or struggling to find clear worked solutions for tough
              topics. SCILAND HUB organizes every past paper alongside its marking scheme by
              academic level, subject, and year—completely free to browse and download.
            </p>
            <p>
              For learners seeking deeper guidance, free student accounts unlock self-paced
              courses with instant MCQ grading and direct 1-on-1 tutoring sessions with qualified
              educators.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
              <Layers className="w-5 h-5 text-brand-600" />
              <p className="text-xl font-bold text-slate-900">O &amp; A Level</p>
              <p className="text-xs text-slate-500">Full ZIMSEC syllabus coverage</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
              <GraduationCap className="w-5 h-5 text-brand-600" />
              <p className="text-xl font-bold text-slate-900">4 Core STEM</p>
              <p className="text-xs text-slate-500">Maths, Physics, Chemistry &amp; CS</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
              <Award className="w-5 h-5 text-brand-600" />
              <p className="text-xl font-bold text-slate-900">100% Free</p>
              <p className="text-xs text-slate-500">Past papers &amp; revision notes</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
              <Users className="w-5 h-5 text-brand-600" />
              <p className="text-xl font-bold text-slate-900">1-on-1 Help</p>
              <p className="text-xs text-slate-500">Scheduled tutor support</p>
            </div>
          </div>
        </section>

        {/* Three Pillars */}
        <section className="space-y-4">
          <h2 className="font-semibold text-slate-900 text-lg px-1">How We Support Learners</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CORE_PILLARS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="card space-y-3">
                <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-slate-900 text-base">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Subjects Covered */}
        <section className="space-y-4">
          <h2 className="font-semibold text-slate-900 text-lg px-1">Subjects We Cover</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SUBJECT_FOCUS.map((subj) => (
              <div
                key={subj.name}
                className="card flex flex-col justify-between gap-2 border-l-4 border-l-brand-600"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-slate-900 text-base">{subj.name}</h3>
                  <span className="badge badge-neutral">{subj.levels}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{subj.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="card bg-brand-600 text-white border-none flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1 max-w-xl">
            <h2 className="text-lg sm:text-xl font-bold">Ready to Start Revising?</h2>
            <p className="text-sm text-white/90">
              Explore free ZIMSEC past papers right away or create an account to track quiz scores
              and book a tutor.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-brand-700 font-semibold text-sm hover:bg-slate-100 transition-colors"
            >
              <span>Browse Resources</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 text-white font-semibold text-sm hover:bg-white/25 transition-colors"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutUsPage;