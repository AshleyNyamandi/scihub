import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, UploadCloud, Loader2 } from 'lucide-react';
import { useResources, useUploadResource } from '../../hooks/useResources';
import type { AcademicLevel, ResourceType, Subject } from '../../types/types';

const LEVELS: AcademicLevel[] = ['O-Level', 'A-Level'];
const SUBJECTS: Subject[] = ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'];
const TYPES: { value: ResourceType; label: string }[] = [
  { value: 'past_paper', label: 'Past Paper' },
  { value: 'marking_scheme', label: 'Marking Scheme' },
  { value: 'revision_question', label: 'Revision Question' },
  { value: 'note', label: 'Revision Note' },
];

interface UploadResourceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UploadResourceModal: React.FC<UploadResourceModalProps> = ({ isOpen, onClose }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [level, setLevel] = useState<AcademicLevel>('O-Level');
  const [subject, setSubject] = useState<Subject>('Mathematics');
  const [type, setType] = useState<ResourceType>('past_paper');
  const [year, setYear] = useState('2025');
  const [linkedPaperId, setLinkedPaperId] = useState('');
  const [file, setFile] = useState<File | null>(null);

  const { data: candidatePapers = [] } = useResources({ level, subject });
  const uploadMutation = useUploadResource(() => {
    setTitle('');
    setDescription('');
    setFile(null);
    setLinkedPaperId('');
    onClose();
  });

  const linkableItems = candidatePapers.filter(
    (r) => r.type === 'past_paper' || r.type === 'revision_question'
  );

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    if (!file) return;

    const payload = new FormData();
    payload.append('title', title);
    payload.append('description', description);
    payload.append('level', level);
    payload.append('subject', subject);
    payload.append('type', type);
    if (year) payload.append('year', year);
    if (type === 'marking_scheme' && linkedPaperId) {
      payload.append('linkedPaperId', linkedPaperId);
    }
    payload.append('file', file);

    uploadMutation.mutate(payload);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-backdrop">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="modal-panel"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="heading-1 text-lg">Upload Resource</h2>
              <button onClick={onClose} className="p-1.5 text-slate-500 hover:text-slate-800">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="form-group">
                <label className="form-label">Title</label>
                <input
                  type="text"
                  required
                  className="form-select"
                  placeholder="e.g. Nov 2025 Paper 1"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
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

                <div className="form-group">
                  <label className="form-label">Resource Type</label>
                  <select
                    className="form-select"
                    value={type}
                    onChange={(e) => setType(e.target.value as ResourceType)}
                  >
                    {TYPES.map((t) => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="form-group">
                  <label className="form-label">Exam / Revision Year</label>
                  <input
                    type="number"
                    min="1990"
                    max="2030"
                    className="form-select"
                    placeholder="2025"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                  />
                </div>

                {type === 'marking_scheme' && (
                  <div className="form-group">
                    <label className="form-label">Associated Paper / Question</label>
                    <select
                      className="form-select"
                      value={linkedPaperId}
                      onChange={(e) => setLinkedPaperId(e.target.value)}
                    >
                      <option value="">None (Standalone)</option>
                      {linkableItems.map((paper) => (
                        <option key={paper._id} value={paper._id}>
                          {paper.title} {paper.year ? `(${paper.year})` : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Description (Optional)</label>
                <input
                  type="text"
                  className="form-select"
                  placeholder="Topics covered or paper notes"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Document File (PDF / Word)</label>
                <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 hover:border-brand-600 rounded-xl p-4 cursor-pointer bg-slate-50/60 transition-colors">
                  <UploadCloud className="w-6 h-6 text-brand-600 mb-1.5" />
                  <span className="text-xs font-medium text-slate-700">
                    {file ? file.name : 'Click to select PDF or Word document (max 10MB)'}
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    required
                    className="hidden"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                  />
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={onClose} className="btn-secondary">
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploadMutation.isPending || !file}
                  className="btn-primary w-auto"
                >
                  {uploadMutation.isPending && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Upload Resource</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};