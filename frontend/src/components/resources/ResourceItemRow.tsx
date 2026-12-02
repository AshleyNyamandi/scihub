import React from 'react';
import { FileText, CheckCircle2, Trash2, ExternalLink } from 'lucide-react';
import type { Resource } from '../../types/types';

interface ResourceItemRowProps {
  resource: Resource;
  linkedSchemes?: Resource[];
  canDelete: boolean;
  onDelete: (id: string) => void;
}

export const ResourceItemRow: React.FC<ResourceItemRowProps> = ({
  resource,
  linkedSchemes = [],
  canDelete,
  onDelete,
}) => {
  const badgeStyle =
    resource.type === 'past_paper' || resource.type === 'revision_question'
      ? 'badge-paper'
      : resource.type === 'marking_scheme'
      ? 'badge-scheme'
      : 'badge-brand';

  return (
    <div className="resource-row">
      <div className="space-y-1.5 min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <FileText className="w-4 h-4 text-brand-600 shrink-0" />
          <span className="font-semibold text-sm text-slate-900 truncate">{resource.title}</span>
          <span className={`badge ${badgeStyle}`}>{resource.type.replace('_', ' ')}</span>
          {resource.year && <span className="badge badge-neutral">{resource.year}</span>}
        </div>

        {resource.description && <p className="text-xs text-slate-500">{resource.description}</p>}

        {linkedSchemes.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {linkedSchemes.map((scheme) => (
              <a
                key={scheme._id}
                href={scheme.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-2.5 py-1 rounded-lg transition-colors"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{scheme.title}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
        <a
          href={resource.fileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary text-xs py-1.5 px-3"
        >
          <span>Open</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>

        {canDelete && (
          <button
            type="button"
            onClick={() => onDelete(resource._id)}
            className="btn-danger-ghost p-2"
            aria-label={`Delete ${resource.title}`}
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};