'use client';

import { useState, useCallback } from 'react';
import { Plus, Activity } from 'lucide-react';
import { Incident, api, IncidentQueryParams } from '@/lib/api';
import { useIncidents } from '@/hooks/useIncidents';
import { useSocket } from '@/hooks/useSocket';
import { StatsBar } from '@/components/dashboard/StatsBar';
import { FilterBar } from '@/components/dashboard/FilterBar';
import { IncidentList } from '@/components/dashboard/IncidentList';
import { CreateIncidentModal } from '@/components/modals/CreateIncidentModal';
import { IncidentDetailModal } from '@/components/modals/IncidentDetailModal';

export default function HomePage() {
  const [createOpen, setCreateOpen] = useState(false);
  const [selected, setSelected] = useState<Incident | null>(null);

  const {
    incidents,
    total,
    loading,
    error,
    query,
    newIds,
    fetchIncidents,
    updateQuery,
    addIncident,
    replaceIncident,
    removeIncident,
  } = useIncidents();

  const handleCreated = useCallback(
    (incident: Incident) => addIncident(incident),
    [addIncident],
  );

  const handleUpdated = useCallback(
    (incident: Incident) => {
      replaceIncident(incident);
      setSelected((prev) => (prev?.id === incident.id ? incident : prev));
    },
    [replaceIncident],
  );

  const handleDeleted = useCallback(
    ({ id }: { id: string }) => {
      removeIncident(id);
      setSelected((prev) => (prev?.id === id ? null : prev));
    },
    [removeIncident],
  );

  useSocket({ onCreated: handleCreated, onUpdated: handleUpdated, onDeleted: handleDeleted });

  const handleDelete = async (id: string) => {
    try {
      await api.deleteIncident(id);
      removeIncident(id);
    } catch (e) {
      console.error('Delete failed:', e);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-slate-800 rounded-lg">
              <Activity size={18} className="text-white" />
            </div>
            <div>
              <h1 className="text-base font-semibold text-slate-800 leading-none">
                Incident Management
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">Real-time tracking dashboard</p>
            </div>
          </div>

          <button
            onClick={() => setCreateOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white text-sm font-medium rounded-xl hover:bg-slate-700 transition-colors"
          >
            <Plus size={16} />
            New Incident
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <StatsBar incidents={incidents} />

        <FilterBar query={query} onChange={(updates) => updateQuery(updates)} />

        {!loading && (
          <p className="text-xs text-slate-400 mb-4">
            {total} incident{total !== 1 ? 's' : ''} found
          </p>
        )}

        <IncidentList
          incidents={incidents}
          total={total}
          limit={query.limit || 10}
          loading={loading}
          error={error}
          newIds={newIds}
          page={query.page || 1}
          onPageChange={(p) => updateQuery({ page: p })}
          onSelect={setSelected}
          onDelete={handleDelete}
        />
      </main>

      <CreateIncidentModal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={() => fetchIncidents(query)}
      />

      <IncidentDetailModal
        incident={selected}
        onClose={() => setSelected(null)}
        onUpdated={(updated) => {
          replaceIncident(updated);
          setSelected(updated);
        }}
      />
    </div>
  );
}
