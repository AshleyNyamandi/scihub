import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';
import {
  Folder,
  FolderOpen,
  BookOpen,
  Plus,
  Search,
  ChevronDown,
  ChevronRight,
  Loader2,
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { ResourceItemRow } from '../../components/resources/ResourceItemRow';
import { UploadResourceModal } from '../../components/resources/UploadResourceModal';
import type { AcademicLevel, ResourceType, Subject } from '../../types/types';
import { groupResourcesByHierarchy } from '../../ultis/groupResources';
import { useDeleteResource, useResources, type ResourceFilters } from '../../hooks/useResources';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';


const PAGE_HEADINGS: Record<string, { title: string; subtitle: string }> = {
  note: {
    title: 'Revision Guides',
    subtitle: 'Syllabus notes grouped by level and subject',
  },
  revision_question: {
    title: 'Topical Papers',
    subtitle: 'Topic-by-topic revision questions with linked marking schemes',
  },
  past_paper: {
    title: 'Past Papers',
    subtitle: 'Exam papers organized by level, subject, and year with marking schemes',
  },
};

export const ResourcesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [openSubjects, setOpenSubjects] = useState<Record<string, boolean>>({});
  const [uploadOpen, setUploadOpen] = useState(false);

  const filters: ResourceFilters = {
    level: (searchParams.get('level') as AcademicLevel) || '',
    subject: (searchParams.get('subject') as Subject) || '',
    type: (searchParams.get('type') as ResourceType) || '',
    search: searchParams.get('search') || '',
  };

  const updateFilter = (key: keyof ResourceFilters, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next, { replace: true });
  };

  const user = useAuthStore((state) => state.user);
  const { data: resources = [], isLoading } = useResources(filters);
  const deleteMutation = useDeleteResource();

  const canUpload = user?.role === 'teacher' || user?.role === 'admin';
  const groupedTree = useMemo(() => groupResourcesByHierarchy(resources), [resources]);

  const activeHeader =
    (filters.type && PAGE_HEADINGS[filters.type]) || {
      title: 'Resource Folders',
      subtitle: 'Get access to notes, past papers and revision guides.',
    };

  useDocumentTitle(
    filters.level ? `${activeHeader.title} (${filters.level})` : activeHeader.title
  );

  const toggleSubjectFolder = (key: string) => {
    setOpenSubjects((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="heading-1">{activeHeader.title}</h1>
            {filters.level && <span className="badge badge-brand">{filters.level}</span>}
            {filters.subject && <span className="badge badge-neutral">{filters.subject}</span>}
          </div>
          <p className="text-muted mt-1">{activeHeader.subtitle}</p>
        </div>

        {canUpload && (
          <button
            type="button"
            onClick={() => setUploadOpen(true)}
            className="btn-primary w-auto self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Upload Resource</span>
          </button>
        )}
      </div>

      {/* Filter Bar */}
      <div className="card grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="input-wrapper">
          <Search className="input-icon" />
          <input
            type="text"
            className="form-input"
            placeholder="Search title..."
            value={filters.search || ''}
            onChange={(e) => updateFilter('search', e.target.value)}
          />
        </div>

        <select
          className="form-select"
          value={filters.level || ''}
          onChange={(e) => updateFilter('level', e.target.value)}
        >
          <option value="">All Levels</option>
          <option value="O-Level">O-Level</option>
          <option value="A-Level">A-Level</option>
        </select>

        <select
          className="form-select"
          value={filters.subject || ''}
          onChange={(e) => updateFilter('subject', e.target.value)}
        >
          <option value="">All Subjects</option>
          <option value="Mathematics">Mathematics</option>
          <option value="Physics">Physics</option>
          <option value="Chemistry">Chemistry</option>
          <option value="Computer Science">Computer Science</option>
        </select>

        <select
          className="form-select"
          value={filters.type || ''}
          onChange={(e) => updateFilter('type', e.target.value)}
        >
          <option value="">All Resource Types</option>
          <option value="past_paper">Past Papers</option>
          <option value="marking_scheme">Marking Schemes</option>
          <option value="revision_question">Topical Papers</option>
          <option value="note">Revision Guides</option>
        </select>
      </div>

      {/* Folder Tree */}
      {isLoading ? (
        <div className="card flex items-center justify-center py-12">
          <Loader2 className="w-7 h-7 text-brand-600 animate-spin" />
        </div>
      ) : Object.keys(groupedTree).length === 0 ? (
        <div className="card text-center py-12 text-slate-500 text-sm">
          No resources match your current filters.
        </div>
      ) : (
        <div className="space-y-6">
          {(Object.keys(groupedTree) as AcademicLevel[]).map((level) => {
            const subjectsMap = groupedTree[level]!;
            return (
              <section key={level} className="space-y-3">
                <h2 className="text-base font-bold text-slate-800 uppercase tracking-wider px-1">
                  {level}
                </h2>

                <div className="space-y-3">
                  {(Object.keys(subjectsMap) as Subject[]).map((subject) => {
                    const folderKey = `${level}-${subject}`;
                    const isOpen = openSubjects[folderKey] ?? false;
                    const subjectData = subjectsMap[subject]!;

                    return (
                      <div key={folderKey} className="folder-section">
                        <button
                          type="button"
                          onClick={() => toggleSubjectFolder(folderKey)}
                          className="folder-header"
                        >
                          <div className="flex items-center gap-3">
                            {isOpen ? (
                              <FolderOpen className="w-5 h-5 text-brand-600" />
                            ) : (
                              <Folder className="w-5 h-5 text-slate-400" />
                            )}
                            <span className="font-semibold text-slate-900">{subject}</span>
                          </div>
                          {isOpen ? (
                            <ChevronDown className="w-4 h-4 text-slate-400" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-slate-400" />
                          )}
                        </button>

                        {isOpen && (
                          <div className="px-5 pb-5 pt-1 space-y-5 border-t border-slate-100">
                            {subjectData.years.map((yearBucket) => (
                              <div key={yearBucket.yearLabel} className="space-y-2.5">
                                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                                  <Folder className="w-3.5 h-3.5 text-amber-600" />
                                  <span>{yearBucket.yearLabel}</span>
                                </h3>

                                <div className="space-y-2 pl-2 border-l-2 border-slate-100">
                                  {yearBucket.papers.map((paper) => (
                                    <ResourceItemRow
                                      key={paper._id}
                                      resource={paper}
                                      linkedSchemes={subjectData.schemesByParentId[paper._id] || []}
                                      canDelete={
                                        user?.role === 'admin' || paper.uploadedBy?._id === user?._id
                                      }
                                      onDelete={(id) => deleteMutation.mutate(id)}
                                    />
                                  ))}

                                  {yearBucket.standaloneSchemes.map((scheme) => (
                                    <ResourceItemRow
                                      key={scheme._id}
                                      resource={scheme}
                                      canDelete={
                                        user?.role === 'admin' || scheme.uploadedBy?._id === user?._id
                                      }
                                      onDelete={(id) => deleteMutation.mutate(id)}
                                    />
                                  ))}
                                </div>
                              </div>
                            ))}

                            {subjectData.notes.length > 0 && (
                              <div className="space-y-2.5">
                                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                                  <BookOpen className="w-3.5 h-3.5 text-brand-600" />
                                  <span>Revision Guides</span>
                                </h3>

                                <div className="space-y-2 pl-2 border-l-2 border-brand-100">
                                  {subjectData.notes.map((note) => (
                                    <ResourceItemRow
                                      key={note._id}
                                      resource={note}
                                      canDelete={
                                        user?.role === 'admin' || note.uploadedBy?._id === user?._id
                                      }
                                      onDelete={(id) => deleteMutation.mutate(id)}
                                    />
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {canUpload && <UploadResourceModal isOpen={uploadOpen} onClose={() => setUploadOpen(false)} />}
    </div>
  );
};