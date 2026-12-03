import { cn } from '@/utils/cn';
import { PROPERTY_STATUS } from '@/utils/statusConfig';

export const Chip = ({ cls, children, className }) => (
  <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset', cls, className)}>
    {children}
  </span>
);
export const StatusBadge = ({ status, map = PROPERTY_STATUS, className }) => {
  const s = map[status] || { label: status || '—', cls: 'bg-gray-100 text-gray-700 ring-gray-300' };
  return <Chip cls={s.cls} className={className}>{s.label}</Chip>;
};
