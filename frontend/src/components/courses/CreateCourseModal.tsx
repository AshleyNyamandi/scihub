import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, X, Loader2 } from 'lucide-react';
import { useCreateCourse } from '../../hooks/useCourses';
import type { AcademicLevel, Subject } from '../../types/types';

const LEVELS: AcademicLevel[] = ['O-Level', 'A-Level'];
const SUBJECTS: Subject[] = ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'];

interface DraftLesson {
  title: string;
  content: string;
  resourceUrl: string;
}

interface DraftQuestion {
  questionText: string;
  options: [string, string, string, string];
  correctOptionIndex: number;
  explanation: string;
}

const emptyLesson = (): DraftLesson => ({ title: '', content: '', resourceUrl: '' });
const emptyQuestion = (): DraftQuestion => ({
  questionText: '',
  options: ['', '', '', ''],
  correctOptionIndex: 0,
  explanation: '',
});

interface CreateCourseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateCourseModal: React.FC<CreateCourseModalProps> = ({ isOpen, onClose }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [level, setLevel] = useState<AcademicLevel>('O-Level');
  const [subject, setSubject] = useState<Subject>('Mathematics');
  const [lessons, setLessons] = useState<DraftLesson[]>([emptyLesson()]);
  const [questions, setQuestions] = useState<DraftQuestion[]>([emptyQuestion()]);

  const resetAndClose = () => {
    setTitle('');
    setDescription('');
    setLessons([emptyLesson()]);
    setQuestions([emptyQuestion()]);
    onClose();
  };

  const createMutation = useCreateCourse(resetAndClose);

  const updateLesson = (idx: number, patch: Partial<DraftLesson>) => {
    setLessons((prev) => prev.map((item, i) => (i === idx ? { ...item, ...patch } : item)));
  };

  const updateQuestion = (idx: number, patch: Partial<DraftQuestion>) => {
    setQuestions((prev) => prev.map((item, i) => (i === idx ? { ...item, ...patch } : item)));
  };

  const updateQuestionOption = (qIdx: number, optIdx: number, value: string) => {
    setQuestions((prev) =>
      prev.map((q, i) => {
        if (i !== qIdx) return q;
        const nextOptions = [...q.options] as [string, string, string, string];
        nextOptions[optIdx] = value;
        return { ...q, options: nextOptions };
      })
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedLessons = lessons
      .filter((l) => l.title.trim() && l.content.trim())
      .map((l, idx) => ({
        title: l.title.trim(),
        content: l.content.trim(),
        resourceUrl: l.resourceUrl.trim() || undefined,
        order: idx + 1,
      }));

    const formattedQuestions = questions
      .filter((q) => q.questionText.trim() && q.options.every((o) => o.trim()))
      .map((q) => ({
        questionText: q.questionText.trim(),
        options: q.options.map((o) => o.trim()),
        correctOptionIndex: q.correctOptionIndex,
        explanation: q.explanation.trim() || undefined,
      }));

    createMutation.mutate({
      title: title.trim(),
      description: description.trim(),
      level,
      subject,
      lessons: formattedLessons,
      questions: formattedQuestions,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-backdrop">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="modal-panel max-w-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="heading-1 text-lg">Create Course & MCQ Quiz</h2>
              <button type="button" onClick={resetAndClose} className="p-1.5 text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Course Metadata */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="form-group sm:col-span-2">
                  <label className="form-label">Course Title</label>
                  <input
                    type="text"
                    required
                    className="form-select"
                    placeholder="e.g. A-Level Mechanics: Kinematics & Projectile Motion"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Level</label>
                  <select
                    className="form-select"
                    value={level}
                    onChange={(e) => setLevel(e.target.value as AcademicLevel)}
                  >
                    {LEVELS.map((l) => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <select
                    className="form-select"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value as Subject)}
                  >
                    {SUBJECTS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group sm:col-span-2">
                  <label className="form-label">Summary</label>
                  <textarea
                    rows={2}
                    required
                    className="form-select"
                    placeholder="What syllabus objectives does this module cover?"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
              </div>

              {/* Lessons */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-800">Self-Paced Lessons</h3>
                  <button
                    type="button"
                    onClick={() => setLessons((prev) => [...prev, emptyLesson()])}
                    className="btn-secondary text-xs py-1.5 px-3"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Lesson</span>
                  </button>
                </div>

                {lessons.map((lesson, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-500">
                        Lesson {idx + 1}
                      </span>
                      {lessons.length > 1 && (
                        <button
                          type="button"
                          onClick={() => setLessons((prev) => prev.filter((_, i) => i !== idx))}
                          className="btn-danger-ghost p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    <input
                      type="text"
                      className="form-select text-xs"
                      placeholder="Lesson heading"
                      value={lesson.title}
                      onChange={(e) => updateLesson(idx, { title: e.target.value })}
                    />
                    <textarea
                      rows={3}
                      className="form-select text-xs"
                      placeholder="Lesson notes, formulas, and worked examples..."
                      value={lesson.content}
                      onChange={(e) => updateLesson(idx, { content: e.target.value })}
                    />
                    <input
                      type="url"
                      className="form-select text-xs"
                      placeholder="Optional PDF or reference link (https://...)"
                      value={lesson.resourceUrl}
                      onChange={(e) => updateLesson(idx, { resourceUrl: e.target.value })}
                    />
                  </div>
                ))}
              </div>

              {/* Multiple-Choice Questions */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-800">Multiple-Choice Questions</h3>
                  <button
                    type="button"
                    onClick={() => setQuestions((prev) => [...prev, emptyQuestion()])}
                    className="btn-secondary text-xs py-1.5 px-3"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Question</span>
                  </button>
                </div>

                {questions.map((q, qIdx) => (
                  <div
                    key={qIdx}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-500">
                        Question {qIdx + 1}
                      </span>
                      {questions.length > 1 && (
                        <button
                          type="button"
                          onClick={() => setQuestions((prev) => prev.filter((_, i) => i !== qIdx))}
                          className="btn-danger-ghost p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    <input
                      type="text"
                      className="form-select text-xs"
                      placeholder="Enter MCQ stem..."
                      value={q.questionText}
                      onChange={(e) => updateQuestion(qIdx, { questionText: e.target.value })}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, optIdx) => (
                        <input
                          key={optIdx}
                          type="text"
                          className="form-select text-xs"
                          placeholder={`Option ${String.fromCharCode(65 + optIdx)}`}
                          value={opt}
                          onChange={(e) => updateQuestionOption(qIdx, optIdx, e.target.value)}
                        />
                      ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div className="form-group">
                        <label className="text-xs font-medium text-slate-600">Correct Answer</label>
                        <select
                          className="form-select text-xs py-1.5"
                          value={q.correctOptionIndex}
                          onChange={(e) =>
                            updateQuestion(qIdx, { correctOptionIndex: Number(e.target.value) })
                          }
                        >
                          <option value={0}>Option A</option>
                          <option value={1}>Option B</option>
                          <option value={2}>Option C</option>
                          <option value={3}>Option D</option>
                        </select>
                      </div>

                      <div className="form-group">
                        <label className="text-xs font-medium text-slate-600">
                          Solution Explanation (Optional)
                        </label>
                        <input
                          type="text"
                          className="form-select text-xs py-1.5"
                          placeholder="Why this option is right"
                          value={q.explanation}
                          onChange={(e) => updateQuestion(qIdx, { explanation: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button type="button" onClick={resetAndClose} className="btn-secondary">
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={createMutation.isPending}
                  className="btn-primary w-auto"
                >
                  {createMutation.isPending && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Publish Course</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};