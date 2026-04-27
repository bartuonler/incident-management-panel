'use client';

import { useState } from 'react';
import { Incident } from '@/lib/api';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { SeverityBadge } from '@/components/ui/SeverityBadge';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { AlertCircle, Inbox, Trash2, ChevronRight, ChevronLeft } from 'lucide-react';
import clsx from 'clsx';

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

interface CardProps {
  incident: Incident;
  isNew: boolean;
  onSelect: (incident: Incident) => void;
  onDelete: (id: string) => void;
}

function IncidentCard({ incident, isNew, onSelect, onDelete }: CardProps) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm(`Delete "${incident.title}"?`)) return;
    setDeleting(true);
    onDelete(incident.id);
  };

  return (
    <div
      onClick={() => {
        console.log('incident selected:', incident.id);
        onSelect(incident);
      }}
      className={clsx(
        'group relative bg-white border rounded-xl p-4 cursor-pointer transition-all duration-200',
        'hover:shadow-md hover:border-slate-300 hover:-translate-y-0.5',
        isNew ? 'animate-slide-in border-blue-200 shadow-md' : 'border-slate-200',
        deleting && 'opacity-50 pointer-events-none',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">
            {incident.service}
          </span>
          <h3 className="font-semibold text-slate-800 text-sm leading-snug line-clamp-2 mt-1">
            {incident.title}
          </h3>
          <p className="text-xs text-slate-500 mt-1.5 line-clamp-2">{incident.description}</p>
        </div>
        <ChevronRight size={16} className="text-slate-300 flex-shrink-0 mt-0.5" />
      </div>

      <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
        <div className="flex items-center gap-2">
          <StatusBadge status={incident.status} size="sm" />
          <SeverityBadge severity={incident.severity} size="sm" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">{timeAgo(incident.createdAt)}</span>
          <button
            onClick={handleDelete}
            className="p-1 rounded text-slate-300 hover:text-red-500 hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}

interface ListProps {
  incidents: Incident[];
  total: number;
  limit: number;
  loading: boolean;
  error: string | null;
  newIds: Set<string>;
  page: number;
  onPageChange: (page: number) => void;
  onSelect: (incident: Incident) => void;
  onDelete: (id: string) => void;
}

export function IncidentList({
  incidents,
  total,
  limit,
  loading,
  error,
  newIds,
  page,
  onPageChange,
  onSelect,
  onDelete,
}: ListProps) {
  const totalPages = Math.ceil(total / limit);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3 text-red-500">
        <AlertCircle size={32} />
        <p className="text-sm font-medium">{error}</p>
        <p className="text-xs text-slate-400">Backend'in 3001 portunda çalıştığından emin ol</p>
      </div>
    );
  }

  if (incidents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3 text-slate-400">
        <Inbox size={36} />
        <p className="text-sm font-medium">Incident bulunamadı</p>
        <p className="text-xs">Filtreni değiştir ya da yeni incident oluştur</p>
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {incidents.map((incident) => (
          <IncidentCard
            key={incident.id}
            incident={incident}
            isNew={newIds.has(incident.id)}
            onSelect={onSelect}
            onDelete={onDelete}
          />
        ))}
      </div>

      {/* pagination - en az 2 sayfa varsa goster */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100">
          <p className="text-sm text-slate-500">
            {(page - 1) * limit + 1}–{Math.min(page * limit, total)} / {total}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onPageChange(page - 1)}
              disabled={page <= 1}
              className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="text-sm text-slate-600">
              {page} / {totalPages}
            </span>
            <button
              onClick={() => onPageChange(page + 1)}
              disabled={page >= totalPages}
              className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3 text-red-500">
        <AlertCircle size={32} />
        <p className="text-sm font-medium">{error}</p>
        <p className="text-xs text-slate-400">Check if the backend is running on port 3001</p>
      </div>
    );
  }

  if (incidents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3 text-slate-400">
        <Inbox size={36} />
        <p className="text-sm font-medium">No incidents found</p>
        <p className="text-xs">Try adjusting your filters or create a new incident</p>
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {incidents.map((incident) => (
          <IncidentCard
            key={incident.id}
            incident={incident}
            isNew={newIds.has(incident.id)}
            onSelect={onSelect}
            onDelete={onDelete}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100">
          <p className="text-sm text-slate-500">
            {(page - 1) * limit + 1}–{Math.min(page * limit, total)} of {total}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onPageChange(page - 1)}
              disabled={page <= 1}
              className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="text-sm text-slate-600 px-2">
              {page} / {totalPages}
            </span>
            <button
              onClick={() => onPageChange(page + 1)}
              disabled={page >= totalPages}
              className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
