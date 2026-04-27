import clsx from 'clsx';
import { Status } from '@/lib/api';

const config: Record<Status, { label: string; classes: string }> = {
  open: {
    label: 'Open',
    classes: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  investigating: {
    label: 'Investigating',
    classes: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  resolved: {
    label: 'Resolved',
    classes: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
};

interface Props {
  status: Status;
  size?: 'sm' | 'md';
}

export function StatusBadge({ status, size = 'md' }: Props) {
  const c = config[status];
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full border font-medium badge-transition',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-sm',
        c.classes,
      )}
    >
      {c.label}
    </span>
  );
}
