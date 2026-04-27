'use client';

import { useState, useCallback, useEffect } from 'react';
import { api, Incident, IncidentQueryParams } from '@/lib/api';

export function useIncidents(defaultQuery: IncidentQueryParams = {}) {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState<IncidentQueryParams>({
    page: 1,
    limit: 10,
    ...defaultQuery,
  });

  const [newIds, setNewIds] = useState<Set<string>>(new Set());

  const fetchIncidents = useCallback(async (params: IncidentQueryParams) => {
    try {
      setLoading(true);
      setError(null);
      const result = await api.getIncidents(params);
      setIncidents(result.data);
      setTotal(result.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load incidents');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchIncidents(query);
  }, [query, fetchIncidents]);

  const updateQuery = useCallback((updates: Partial<IncidentQueryParams>) => {
    setQuery((prev) => ({ ...prev, ...updates, page: 1 }));
  }, []);

  const addIncident = useCallback((incident: Incident) => {
    setIncidents((prev) => [incident, ...prev]);
    setTotal((prev) => prev + 1);
    // highlight new incident briefly
    setNewIds((prev) => new Set(prev).add(incident.id));
    setTimeout(() => {
      setNewIds((prev) => {
        const next = new Set(prev);
        next.delete(incident.id);
        return next;
      });
    }, 2500);
  }, []);

  const replaceIncident = useCallback((updated: Incident) => {
    setIncidents((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
  }, []);

  const removeIncident = useCallback((id: string) => {
    setIncidents((prev) => prev.filter((i) => i.id !== id));
    setTotal((prev) => Math.max(0, prev - 1));
  }, []);

  return {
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
  };
}
