import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Clock,
  Video,
  Plus,
  Check,
  XCircle,
  Loader2,
  X,
} from 'lucide-react';
import {
  useBookings,
  useCreateBooking,
  useTutors,
  useUpdateBooking,
} from '../../hooks/useBookingsAndAdmin';
import { useAuthStore } from '../../store/authStore';
import type { Subject } from '../../types/types';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const SUBJECTS: Subject[] = ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'];

export const BookingsPage = () => {

  useDocumentTitle('Tutor Bookings')

  const [modalOpen, setModalOpen] = useState(false);
  const [teacherId, setTeacherId] = useState('');
  const [subject, setSubject] = useState<Subject>('Mathematics');
  const [scheduledAt, setScheduledAt] = useState('');
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [notes, setNotes] = useState('');
  const [meetingLinks, setMeetingLinks] = useState<Record<string, string>>({});

  const user = useAuthStore((state) => state.user);
  const { data: bookings = [], isLoading } = useBookings();
  const { data: tutors = [] } = useTutors();

  const createMutation = useCreateBooking(() => {
    setModalOpen(false);
    setNotes('');
    setScheduledAt('');
  });
  const updateMutation = useUpdateBooking();

  const canBook = user?.role === 'student' || user?.role === 'admin';
  const canManage = user?.role === 'teacher' || user?.role === 'admin';

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teacherId || !scheduledAt) return;
    createMutation.mutate({ teacherId, subject, scheduledAt, durationMinutes, notes });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="heading-1">Tutor Bookings</h1>
          <p className="text-muted">
            One-on-one revision sessions in Mathematics, Physics, Chemistry & Computer Science
          </p>
        </div>

        {canBook && (
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="btn-primary w-auto self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Book a Tutor</span>
          </button>
        )}
      </div>

      {isLoading ? (
        <div className="card flex justify-center py-12">
          <Loader2 className="w-7 h-7 text-brand-600 animate-spin" />
        </div>
      ) : bookings.length === 0 ? (
        <div className="card text-center py-12 text-sm text-slate-500">
          No tutoring sessions scheduled yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {bookings.map((b) => {
            const draftLink = meetingLinks[b._id] ?? b.meetingLink ?? '';
            return (
              <div key={b._id} className="card flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="badge badge-brand mb-1.5">{b.subject}</span>
                      <h3 className="font-semibold text-slate-900">
                        {user?.role === 'teacher'
                          ? `Student: ${b.studentId?.name}`
                          : `Tutor: ${b.teacherId?.name}`}
                      </h3>
                    </div>
                    <span className={`badge badge-${b.status}`}>{b.status}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {new Date(b.scheduledAt).toLocaleString()}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {b.durationMinutes} mins
                    </span>
                  </div>

                  {b.notes && (
                    <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      {b.notes}
                    </p>
                  )}

                  {b.meetingLink && (
                    <a
                      href={b.meetingLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:underline"
                    >
                      <Video className="w-3.5 h-3.5" />
                      <span>Join Online Session</span>
                    </a>
                  )}
                </div>

                {/* Actions */}
                <div className="pt-3 border-t border-slate-100 space-y-2.5">
                  {canManage && b.status !== 'cancelled' && b.status !== 'completed' && (
                    <div className="flex gap-2">
                      <input
                        type="url"
                        placeholder="Paste Google Meet / Zoom link..."
                        className="form-select py-1.5 text-xs"
                        value={draftLink}
                        onChange={(e) =>
                          setMeetingLinks((prev) => ({ ...prev, [b._id]: e.target.value }))
                        }
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateMutation.mutate({
                            id: b._id,
                            status: 'confirmed',
                            meetingLink: draftLink,
                          })
                        }
                        className="btn-secondary text-xs py-1.5 px-3 text-emerald-700 border-emerald-200 hover:bg-emerald-50 shrink-0"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Confirm</span>
                      </button>
                    </div>
                  )}

                  <div className="flex items-center justify-end gap-2">
                    {canManage && b.status === 'confirmed' && (
                      <button
                        type="button"
                        onClick={() => updateMutation.mutate({ id: b._id, status: 'completed' })}
                        className="btn-secondary text-xs py-1.5 px-3"
                      >
                        Mark Completed
                      </button>
                    )}

                    {b.status !== 'cancelled' && b.status !== 'completed' && (
                      <button
                        type="button"
                        onClick={() => updateMutation.mutate({ id: b._id, status: 'cancelled' })}
                        className="btn-danger-ghost text-xs py-1.5 px-2.5"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Cancel</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Book Tutor Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="modal-backdrop">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="modal-panel"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h2 className="heading-1 text-lg">Schedule a Tutoring Session</h2>
                <button onClick={() => setModalOpen(false)} className="p-1.5 text-slate-500">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleBookSubmit} className="space-y-4">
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

                <div className="form-group">
                  <label className="form-label">Select Tutor</label>
                  <select
                    required
                    className="form-select"
                    value={teacherId}
                    onChange={(e) => setTeacherId(e.target.value)}
                  >
                    <option value="">Choose a verified teacher...</option>
                    {tutors.map((t) => (
                      <option key={t._id} value={t._id}>
                        {t.name} ({t.enrolledSubjects?.join(', ') || 'STEM Tutor'})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="form-group">
                    <label className="form-label">Date & Time</label>
                    <input
                      type="datetime-local"
                      required
                      className="form-select"
                      value={scheduledAt}
                      onChange={(e) => setScheduledAt(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Duration (Minutes)</label>
                    <select
                      className="form-select"
                      value={durationMinutes}
                      onChange={(e) => setDurationMinutes(Number(e.target.value))}
                    >
                      <option value={30}>30 mins</option>
                      <option value={60}>60 mins</option>
                      <option value={90}>90 mins</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Topics / Past Paper Focus (Optional)</label>
                  <input
                    type="text"
                    className="form-select"
                    placeholder="e.g. A-Level Physics Mechanics or Nov 2024 Paper 2"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={createMutation.isPending}
                    className="btn-primary w-auto"
                  >
                    {createMutation.isPending && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>Request Session</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};