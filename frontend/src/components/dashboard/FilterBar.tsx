'use client';

import { Search, SlidersHorizontal } from 'lucide-react';
import { IncidentQueryParams, Severity, Status } from '@/lib/api';

interface Props {
  query: IncidentQueryParams;
  onChange: (updates: Partial<IncidentQueryParams>) => void;
}

export function FilterBar({ query, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-3 mb-6">
      {/* status filter */}
      <div className="flex items-center gap-1.5">
        <SlidersHorizontal size={15} className="text-slate-400" />
        <select
          value={query.status || ''}
          onChange={(e) => onChange({ status: e.target.value as Status | '' })}
          className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-300 cursor-pointer"
        >
          <option value="">All statuses</option>
          <option value="open">Open</option>
          <option value="investigating">Investigating</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>

      {/* severity filter */}
      <select
        value={query.severity || ''}
        onChange={(e) => onChange({ severity: e.target.value as Severity | '' })}
        className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-300 cursor-pointer"
      >
        <option value="">All severities</option>
        <option value="critical">Critical</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>

      {/* service search */}
      <div className="relative flex-1 min-w-[180px]">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Filter by service..."
          value={query.service || ''}
          onChange={(e) => onChange({ service: e.target.value })}
          className="w-full pl-8 pr-3 py-1.5 text-sm border border-slate-200 rounded-lg bg-white text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-300"
        />
      </div>
    </div>
  );
}
