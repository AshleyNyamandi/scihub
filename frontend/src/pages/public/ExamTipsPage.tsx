import { Link } from 'react-router';
import { motion } from 'framer-motion';
import {
  Lightbulb,
  CalendarRange,
  FileCheck2,
  BatteryCharging,
  ShieldAlert,
  ArrowRight,
  Mail,
} from 'lucide-react';
import { PublicNavbar } from '../../components/public/PublicNavbar';
import Footer from '../../components/public/Footer';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const REVISION_PHASES = [
  {
    phase: 'Phase 1: Concept & Notes Foundation',
    focus: 'Build clear, concise notes from the ZIMSEC syllabus—avoid passive highlighting alone. Write key definitions, laws, and formulas onto a single summary page per topic and test recall from memory.',
  },
  {
    phase: 'Phase 2: Topical Past Papers & Marking Schemes',
    focus: 'Drill past paper questions topic by topic so you recognize how ZIMSEC phrases questions across years. Mark your work strictly against the marking scheme to see where method marks, units, and significant figures are awarded.',
  },
  {
    phase: 'Phase 3: Timed Full-Paper Simulation',
    focus: 'Sit full papers under strict exam time limits with no notes. Review every mark lost afterward and redo those exact questions until you get them right consistently.',
  },
];

const STEM_STRATEGIES = [
  {
    title: 'Show Full Working for Method Marks',
    detail:
      'In Mathematics, Physics, and Chemistry calculations, write down the starting formula, substitute values cleanly, and state final units. Even if an arithmetic slip occurs, clear working can still earn method marks.',
  },
  {
    title: 'Match Answer Length to Mark Allocation',
    detail:
      'A 1-mark or 2-mark question calls for a direct fact, value, or brief reason, while a 4-mark or 6-mark structured or essay item requires multi-step explanation or linked points.',
  },
  {
    title: 'Space Out Difficult Topics',
    detail:
      'Rotate challenging topics across days rather than cramming everything in one marathon session. Short, focused blocks with scheduled breaks protect concentration and retention.',
  },
  {
    title: 'Keep Offline Study Packs Ready',
    detail:
      'Power cuts and data limits happen. Download past papers, topical sets, and revision guides ahead of time and keep printed or offline notes for uninterrupted study.',
  },
];

const EXAM_DAY_CHECKLIST = [
  'Confirm your examination centre, timetable, subject entries, and permitted items early with your school or ZIMSEC centre.',
  'Arrive well ahead of time—missing a paper or arriving past the grace window can result in disqualification or missing subject results.',
  'Leave smartwatches, phones, and unauthorized notes outside the exam room, and write your candidate and centre details clearly on answer sheets.',
  'Pace yourself across sections and leave a few minutes at the end to re-read instructions and check calculations.',
];

export const ExamTipsPage = () => {
  useDocumentTitle('ZIMSEC Exam Tips');

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <PublicNavbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-3xl space-y-2.5"
        >
          <div className="inline-flex items-center gap-2">
            <span className="badge badge-brand">Support</span>
            <span className="text-xs text-slate-500">O-Level &amp; A-Level STEM</span>
          </div>
          <h1 className="heading-1 text-2xl sm:text-3xl flex items-center gap-2.5">
            <Lightbulb className="w-7 h-7 text-brand-600 shrink-0" />
            <span>ZIMSEC Exam Tips &amp; Revision Guide</span>
          </h1>
          <p className="text-muted text-sm sm:text-base leading-relaxed">
            Practical study routines, marking-scheme habits, and exam-day preparation to help you
            approach ZIMSEC Mathematics, Physics, Chemistry, and Computer Science papers with
            confidence.
          </p>
        </motion.div>

        {/* Three-Stage Revision Flow */}
        <section className="card space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
              <CalendarRange className="w-4 h-4" />
            </div>
            <h2 className="font-semibold text-slate-900 text-base">
              1. A Three-Stage Revision Progression
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {REVISION_PHASES.map((item) => (
              <div
                key={item.phase}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2"
              >
                <h3 className="font-semibold text-slate-900 text-sm">{item.phase}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.focus}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Subject & Study Habits */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 px-1">
            <FileCheck2 className="w-5 h-5 text-brand-600" />
            <h2 className="font-semibold text-slate-900 text-base">
              2. High-Impact Study &amp; Answering Habits
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {STEM_STRATEGIES.map((tip) => (
              <div key={tip.title} className="card space-y-2">
                <h3 className="font-semibold text-slate-900 text-sm sm:text-base">{tip.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{tip.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Exam Room Readiness */}
        <section className="card space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <h2 className="font-semibold text-slate-900 text-base">
              3. Exam Readiness &amp; Conduct Reminders
            </h2>
          </div>

          <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed list-disc pl-5">
            {EXAM_DAY_CHECKLIST.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>

        {/* Next Actions */}
        <section className="card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center shrink-0 mt-0.5">
              <BatteryCharging className="w-4 h-4" />
            </div>
            <div className="space-y-0.5">
              <h2 className="font-semibold text-slate-900 text-sm sm:text-base">
                Put These Tips Into Practice
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Download past papers and marking schemes or reach out for 1-on-1 subject help.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link to="/explore?type=past_paper" className="btn-primary w-auto text-xs py-2.5 px-4">
              <span>Browse Past Papers</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link to="/contact" className="btn-secondary text-xs py-2.5 px-4">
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

export default ExamTipsPage;