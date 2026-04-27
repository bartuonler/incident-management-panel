'use client';

import { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Incident, Status, Severity, api } from '@/lib/api';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { SeverityBadge } from '@/components/ui/SeverityBadge';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { Clock, Server, Calendar } from 'lucide-react';

interface Props {
  incident: Incident | null;
  onClose: () => void;
  onUpdated: (updated: Incident) => void;
}

const STATUSES: Status[] = ['open', 'investigating', 'resolved'];
const SEVERITIES: Severity[] = ['low', 'medium', 'high', 'critical'];

function formatDate(d: string) {
  return new Date(d).toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function IncidentDetailModal({ incident, onClose, onUpdated }: Props) {
  const [updating, setUpdating] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  if (!incident) return null;

  const handleStatusChange = async (status: Status) => {
    if (status === incident.status) return;
    try {
      setUpdating(true);
      setErr(null);
      const updated = await api.updateIncident(incident.id, { status });
      onUpdated(updated);
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Update failed');
    } finally {
      setUpdating(false);
    }
  };

  const handleSeverityChange = async (severity: Severity) => {
    if (severity === incident.severity) return;
    try {
      setUpdating(true);
      setErr(null);
      const updated = await api.updateIncident(incident.id, { severity });
      onUpdated(updated);
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Update failed');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <Modal isOpen={!!incident} onClose={onClose} title="Incident Detail" size="lg">
      <div className="space-y-5">
        {/* title + service */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Server size={13} className="text-slate-400" />
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">
              {incident.service}
            </span>
          </div>
          <h3 className="text-base font-semibold text-slate-800 leading-snug">{incident.title}</h3>
        </div>

        {/* description */}
        <div className="bg-slate-50 rounded-xl p-4">
          <p className="text-sm text-slate-600 leading-relaxed">{incident.description}</p>
        </div>

        {/* timestamps */}
        <div className="flex items-center gap-4 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <Calendar size={12} />
            Created {formatDate(incident.createdAt)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={12} />
            Updated {formatDate(incident.updatedAt)}
          </span>
        </div>

        {/* status controls */}
        <div>
          <p className="text-xs font-medium text-slate-500 mb-2">Status</p>
          <div className="flex gap-2">
            {STATUSES.map((s) => (
              <button
                key={s}
                onClick={() => handleStatusChange(s)}
                disabled={updating}
                className={`flex-1 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                  incident.status === s
                    ? 'bg-slate-800 text-white border-slate-800'
                    : 'bg-white text-slate-500 border-slate-200 hover:border-slate-400 hover:text-slate-700'
                } disabled:opacity-50`}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* severity controls */}
        <div>
          <p className="text-xs font-medium text-slate-500 mb-2">Severity</p>
          <div className="flex gap-2">
            {SEVERITIES.map((sev) => (
              <button
                key={sev}
                onClick={() => handleSeverityChange(sev)}
                disabled={updating}
                className={`flex-1 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                  incident.severity === sev
                    ? 'bg-slate-800 text-white border-slate-800'
                    : 'bg-white text-slate-500 border-slate-200 hover:border-slate-400 hover:text-slate-700'
                } disabled:opacity-50`}
              >
                {sev.charAt(0).toUpperCase() + sev.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* current badges */}
        <div className="flex items-center gap-2 pt-1">
          {updating && <LoadingSpinner size="sm" />}
          {!updating && (
            <>
              <StatusBadge status={incident.status} />
              <SeverityBadge severity={incident.severity} />
            </>
          )}
        </div>

        {err && (
          <p className="text-sm text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
            {err}
          </p>
        )}
      </div>
    </Modal>
  );
}
