import React, { useState } from 'react';
import { Link, useParams } from 'react-router';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  Loader2,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useCourseDetail, useSubmitQuiz } from '../../hooks/useCourses';
import type { QuizQuestionBreakdown } from '../../types/types';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

export const CoursePlayerPage = () => {

  
  const { id = '' } = useParams();
  const { data, isLoading } = useCourseDetail(id);
  const submitQuiz = useSubmitQuiz(id);

  useDocumentTitle(data?.course?.title || "Scihub cources")


  const [activeTab, setActiveTab] = useState<'lessons' | 'quiz'>('lessons');
  const [lessonIndex, setLessonIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [breakdown, setBreakdown] = useState<QuizQuestionBreakdown[] | null>(null);

  if (isLoading) {
    return (
      <div className="card flex justify-center py-12">
        <Loader2 className="w-7 h-7 text-brand-600 animate-spin" />
      </div>
    );
  }

  if (!data?.course) {
    return (
      <div className="card text-center py-12 space-y-3">
        <p className="text-sm text-slate-600">Course not found.</p>
        <Link to="/dashboard/courses" className="btn-secondary inline-flex">
          Back to Courses
        </Link>
      </div>
    );
  }

  const { course, attempts } = data;
  const sortedLessons = [...course.lessons].sort((a, b) => a.order - b.order);
  const currentLesson = sortedLessons[lessonIndex];
  const allAnswered =
    course.questions.length > 0 &&
    course.questions.every((_, idx) => typeof answers[idx] === 'number');

  const handleSelectOption = (questionIdx: number, optionIdx: number) => {
    if (breakdown) return; // Lock choices after submission until reset
    setAnswers((prev) => ({ ...prev, [questionIdx]: optionIdx }));
  };

  const handleQuizSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allAnswered) return;
    const orderedAnswers = course.questions.map((_, idx) => answers[idx]);
    submitQuiz.mutate(orderedAnswers, {
      onSuccess: (res) => setBreakdown(res.breakdown),
    });
  };

  const handleRetake = () => {
    setAnswers({});
    setBreakdown(null);
    submitQuiz.reset();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <Link
            to="/dashboard/courses"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-brand-600"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Courses</span>
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="heading-1">{course.title}</h1>
            <span className="badge badge-brand">{course.level}</span>
            <span className="badge badge-neutral">{course.subject}</span>
          </div>
          <p className="text-muted">Instructor: {course.createdBy?.name}</p>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center gap-2 self-start">
          <button
            type="button"
            onClick={() => setActiveTab('lessons')}
            className={activeTab === 'lessons' ? 'btn-primary w-auto py-2' : 'btn-secondary py-2'}
          >
            <BookOpen className="w-4 h-4" />
            <span>Lessons ({sortedLessons.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('quiz')}
            className={activeTab === 'quiz' ? 'btn-primary w-auto py-2' : 'btn-secondary py-2'}
          >
            <HelpCircle className="w-4 h-4" />
            <span>MCQ Quiz ({course.questions.length})</span>
          </button>
        </div>
      </div>

      {/* LESSONS VIEW */}
      {activeTab === 'lessons' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <aside className="lg:col-span-4 space-y-2">
            {sortedLessons.length === 0 ? (
              <div className="card text-xs text-slate-500">
                No written lessons yet—jump straight to the MCQ Quiz!
              </div>
            ) : (
              sortedLessons.map((lesson, idx) => (
                <button
                  key={lesson._id || idx}
                  type="button"
                  onClick={() => setLessonIndex(idx)}
                  className={`lesson-tab ${
                    idx === lessonIndex ? 'lesson-tab-active' : 'lesson-tab-idle'
                  }`}
                >
                  <span className="truncate">
                    {idx + 1}. {lesson.title}
                  </span>
                </button>
              ))
            )}
          </aside>

          <section className="lg:col-span-8 card space-y-4">
            {currentLesson ? (
              <>
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h2 className="font-bold text-lg text-slate-900">{currentLesson.title}</h2>
                  {currentLesson.resourceUrl && (
                    <a
                      href={currentLesson.resourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary text-xs py-1.5 px-3"
                    >
                      <span>Attached PDF</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                  {currentLesson.content}
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    disabled={lessonIndex === 0}
                    onClick={() => setLessonIndex((i) => Math.max(0, i - 1))}
                    className="btn-secondary text-xs py-2 disabled:opacity-40"
                  >
                    Previous Lesson
                  </button>

                  {lessonIndex < sortedLessons.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setLessonIndex((i) => i + 1)}
                      className="btn-primary w-auto text-xs py-2"
                    >
                      Next Lesson
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveTab('quiz')}
                      className="btn-primary w-auto text-xs py-2"
                    >
                      Take MCQ Quiz
                    </button>
                  )}
                </div>
              </>
            ) : (
              <p className="text-sm text-slate-500">Select a lesson or start the MCQ Quiz.</p>
            )}
          </section>
        </div>
      )}

      {/* MCQ QUIZ VIEW */}
      {activeTab === 'quiz' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={handleQuizSubmit} className="lg:col-span-8 space-y-4">
            {course.questions.length === 0 ? (
              <div className="card text-sm text-slate-500">
                No multiple-choice questions have been added to this course yet.
              </div>
            ) : (
              <>
                {course.questions.map((q, qIdx) => {
                  const result = breakdown?.[qIdx];
                  return (
                    <motion.div
                      key={q._id || qIdx}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="card space-y-3"
                    >
                      <p className="font-semibold text-sm text-slate-900">
                        {qIdx + 1}. {q.questionText}
                      </p>

                      <div className="space-y-2">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = answers[qIdx] === optIdx;
                          let optionClass = 'mcq-option-idle';

                          if (result) {
                            if (optIdx === result.correctOptionIndex) {
                              optionClass = 'mcq-option-correct';
                            } else if (isSelected && !result.isCorrect) {
                              optionClass = 'mcq-option-wrong';
                            }
                          } else if (isSelected) {
                            optionClass = 'mcq-option-selected';
                          }

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              onClick={() => handleSelectOption(qIdx, optIdx)}
                              className={`mcq-option ${optionClass}`}
                            >
                              <span className="w-6 h-6 rounded-lg bg-white border border-slate-200 text-xs font-bold flex items-center justify-center shrink-0">
                                {OPTION_LETTERS[optIdx] || optIdx + 1}
                              </span>
                              <span className="flex-1">{opt}</span>
                              {result && optIdx === result.correctOptionIndex && (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                              )}
                              {result && isSelected && !result.isCorrect && (
                                <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {result?.explanation && (
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600">
                          <span className="font-semibold text-slate-800">Explanation: </span>
                          {result.explanation}
                        </div>
                      )}
                    </motion.div>
                  );
                })}

                <div className="flex items-center justify-end gap-3">
                  {breakdown ? (
                    <button type="button" onClick={handleRetake} className="btn-secondary">
                      <RotateCcw className="w-4 h-4" />
                      <span>Retake Quiz</span>
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={!allAnswered || submitQuiz.isPending}
                      className="btn-primary w-auto px-6"
                    >
                      {submitQuiz.isPending && <Loader2 className="w-4 h-4 animate-spin" />}
                      <span>Submit Answers</span>
                    </button>
                  )}
                </div>
              </>
            )}
          </form>

          {/* Past Attempts Score History */}
          <aside className="lg:col-span-4 space-y-3">
            <div className="card space-y-3">
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-500" />
                <h3 className="font-semibold text-sm text-slate-900">Your Quiz Attempts</h3>
              </div>

              {attempts.length === 0 ? (
                <p className="text-xs text-slate-500">
                  Complete the quiz to record your first SCILAND practice score.
                </p>
              ) : (
                <div className="space-y-2">
                  {attempts.map((att) => (
                    <div
                      key={att._id}
                      className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-between text-xs"
                    >
                      <div>
                        <p className="font-semibold text-slate-800">
                          {att.score} / {att.totalQuestions} correct
                        </p>
                        <p className="text-slate-400">
                          {new Date(att.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <span
                        className={`badge ${
                          att.percentage >= 50 ? 'badge-confirmed' : 'badge-cancelled'
                        }`}
                      >
                        {att.percentage}%
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};