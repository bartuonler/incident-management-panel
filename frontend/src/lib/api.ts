const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export type Severity = 'low' | 'medium' | 'high' | 'critical';
export type Status = 'open' | 'investigating' | 'resolved';

export interface Incident {
  id: string;
  title: string;
  description: string;
  service: string;
  severity: Severity;
  status: Status;
  createdAt: string;
  updatedAt: string;
}

export interface IncidentListResponse {
  data: Incident[];
  total: number;
  page: number;
  limit: number;
}

export interface CreateIncidentPayload {
  title: string;
  description: string;
  service: string;
  severity?: Severity;
}

export interface UpdateIncidentPayload {
  status?: Status;
  severity?: Severity;
  description?: string;
}

export interface IncidentQueryParams {
  page?: number;
  limit?: number;
  status?: Status | '';
  severity?: Severity | '';
  service?: string;
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const errorBody = await res.json().catch(() => ({ message: 'Something went wrong' }));
    const msg =
      typeof errorBody.message === 'string'
        ? errorBody.message
        : Array.isArray(errorBody.message)
        ? errorBody.message.join(', ')
        : `HTTP ${res.status}`;
    throw new Error(msg);
  }
  if (res.status === 204) return null as T;
  return res.json();
}

export const api = {
  async getIncidents(params: IncidentQueryParams = {}): Promise<IncidentListResponse> {
    const sp = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== '') sp.set(k, String(v));
    });
    const res = await fetch(`${BASE_URL}/incidents?${sp.toString()}`, { cache: 'no-store' });
    return handleResponse<IncidentListResponse>(res);
  },

  async getIncident(id: string): Promise<Incident> {
    const res = await fetch(`${BASE_URL}/incidents/${id}`);
    return handleResponse<Incident>(res);
  },

  async createIncident(payload: CreateIncidentPayload): Promise<Incident> {
    const res = await fetch(`${BASE_URL}/incidents`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return handleResponse<Incident>(res);
  },

  async updateIncident(id: string, payload: UpdateIncidentPayload): Promise<Incident> {
    const res = await fetch(`${BASE_URL}/incidents/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return handleResponse<Incident>(res);
  },

  async deleteIncident(id: string): Promise<void> {
    const res = await fetch(`${BASE_URL}/incidents/${id}`, { method: 'DELETE' });
    return handleResponse<void>(res);
  },
};
