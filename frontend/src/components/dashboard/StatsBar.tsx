import { Incident, Status } from '@/lib/api';

interface Props {
  incidents: Incident[];
}

const statuses: Status[] = ['open', 'investigating', 'resolved'];
const labels: Record<Status, string> = {
  open: 'Open',
  investigating: 'Investigating',
  resolved: 'Resolved',
};
const colors: Record<Status, { bg: string; text: string; num: string }> = {
  open: { bg: 'bg-blue-50 border-blue-100', text: 'text-blue-600', num: 'text-blue-700' },
  investigating: { bg: 'bg-amber-50 border-amber-100', text: 'text-amber-600', num: 'text-amber-700' },
  resolved: { bg: 'bg-emerald-50 border-emerald-100', text: 'text-emerald-600', num: 'text-emerald-700' },
};

export function StatsBar({ incidents }: Props) {
  const counts = statuses.reduce(
    (acc, s) => ({ ...acc, [s]: incidents.filter((i) => i.status === s).length }),
    {} as Record<Status, number>,
  );

  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      {statuses.map((status) => (
        <div key={status} className={`rounded-xl border p-4 ${colors[status].bg}`}>
          <p className={`text-sm font-medium ${colors[status].text}`}>{labels[status]}</p>
          <p className={`text-3xl font-bold mt-1 ${colors[status].num}`}>{counts[status]}</p>
        </div>
      ))}
    </div>
  );
}
