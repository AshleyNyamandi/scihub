import React, { useState } from 'react';
import { Link } from 'react-router';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Loader2,
  Plus,
} from 'lucide-react';
import { useCourses } from '../../hooks/useCourses';
import { useAuthStore } from '../../store/authStore';
import type { AcademicLevel, Subject } from '../../types/types';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export const CoursesPage: React.FC<{ onOpenCreate?: () => void }> = ({ onOpenCreate }) => {

  useDocumentTitle('Self-Paced Courses & MCQs')

  const [level, setLevel] = useState<AcademicLevel | ''>('');
  const [subject, setSubject] = useState<Subject | ''>('');

  const user = useAuthStore((state) => state.user);
  const { data: courses = [], isLoading } = useCourses({ level, subject });

  const canCreate = user?.role === 'teacher' || user?.role === 'admin';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="heading-1">Self-Paced Courses & MCQs</h1>
          <p className="text-muted">
            Structured lessons paired with auto-graded multiple-choice practice quizzes
          </p>
        </div>

        {canCreate && onOpenCreate && (
          <button
            type="button"
            onClick={onOpenCreate}
            className="btn-primary w-auto self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Create Course</span>
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="card grid grid-cols-1 sm:grid-cols-2 gap-3">
        <select
          className="form-select"
          value={level}
          onChange={(e) => setLevel(e.target.value as AcademicLevel | '')}
        >
          <option value="">All Levels</option>
          <option value="O-Level">O-Level</option>
          <option value="A-Level">A-Level</option>
        </select>

        <select
          className="form-select"
          value={subject}
          onChange={(e) => setSubject(e.target.value as Subject | '')}
        >
          <option value="">All Subjects</option>
          <option value="Mathematics">Mathematics</option>
          <option value="Physics">Physics</option>
          <option value="Chemistry">Chemistry</option>
          <option value="Computer Science">Computer Science</option>
        </select>
      </div>

      {/* Course Grid */}
      {isLoading ? (
        <div className="card flex justify-center py-12">
          <Loader2 className="w-7 h-7 text-brand-600 animate-spin" />
        </div>
      ) : courses.length === 0 ? (
        <div className="card text-center py-12 text-sm text-slate-500">
          No self-paced courses published for this filter yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {courses.map((course) => (
            <div key={course._id} className="card flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="badge badge-brand">{course.level}</span>
                  <span className="badge badge-neutral">{course.subject}</span>
                </div>

                <h2 className="font-semibold text-slate-900 text-base">{course.title}</h2>
                <p className="text-xs text-slate-500 line-clamp-3">{course.description}</p>
              </div>

              <div className="space-y-3 pt-3 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-brand-600" />
                    {course.lessons.length} lessons
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    {course.questions.length} MCQs
                  </span>
                </div>

                <Link
                  to={`/dashboard/courses/${course._id}`}
                  className="btn-primary text-xs py-2"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Start Learning & Quiz</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};