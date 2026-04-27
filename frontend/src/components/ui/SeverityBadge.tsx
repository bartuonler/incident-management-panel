import clsx from 'clsx';
import { Severity } from '@/lib/api';

const config: Record<Severity, { label: string; classes: string; dot: string }> = {
  low: {
    label: 'Low',
    classes: 'bg-slate-50 text-slate-600 border-slate-200',
    dot: 'bg-slate-400',
  },
  medium: {
    label: 'Medium',
    classes: 'bg-yellow-50 text-yellow-700 border-yellow-200',
    dot: 'bg-yellow-500',
  },
  high: {
    label: 'High',
    classes: 'bg-orange-50 text-orange-700 border-orange-200',
    dot: 'bg-orange-500',
  },
  critical: {
    label: 'Critical',
    classes: 'bg-red-50 text-red-700 border-red-200',
    dot: 'bg-red-500',
  },
};

interface Props {
  severity: Severity;
  size?: 'sm' | 'md';
}

export function SeverityBadge({ severity, size = 'md' }: Props) {
  const c = config[severity];
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full border font-medium',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-sm',
        c.classes,
      )}
    >
      <span className={clsx('h-1.5 w-1.5 rounded-full flex-shrink-0', c.dot)} />
      {c.label}
    </span>
  );
}
