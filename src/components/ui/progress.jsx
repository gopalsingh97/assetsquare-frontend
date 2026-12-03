import { cn } from '@/utils/cn';
export const Progress = ({ value = 0, className, tone = 'emerald', label }) => {
  const v = Math.max(0, Math.min(100, Number(value) || 0));
  return (
    <div
      role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(v)} aria-label={label || 'Funding progress'}
      className={cn('h-2 w-full overflow-hidden rounded-full bg-gray-200', className)}
    >
      <div className={cn('h-full rounded-full transition-all', tone === 'gold' ? 'bg-gold' : 'bg-emerald')} style={{ width: `${v}%` }} />
    </div>
  );
};
