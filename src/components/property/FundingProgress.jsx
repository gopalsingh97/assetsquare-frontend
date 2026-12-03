import { Progress } from '@/components/ui/progress';
import { formatPct } from '@/utils/formatINR';

export function FundingProgress({ property, compact = false }) {
  const pct = property.fundingPct ?? (property.totalUnits ? (property.unitsSold / property.totalUnits) * 100 : 0);
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between text-sm">
        <span className="font-semibold text-emerald-dark">{formatPct(pct)} funded</span>
        <span className="text-muted">{(property.unitsSold ?? 0).toLocaleString('en-IN')} / {(property.totalUnits ?? 0).toLocaleString('en-IN')} units</span>
      </div>
      <Progress value={pct} className={compact ? 'h-1.5' : 'h-2.5'} />
    </div>
  );
}
