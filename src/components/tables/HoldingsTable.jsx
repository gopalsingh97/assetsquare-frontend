import { Link } from 'react-router-dom';
import { StatusBadge } from '@/components/common/StatusBadge';
import { formatINR, formatPct } from '@/utils/formatINR';
import { cn } from '@/utils/cn';

export function HoldingsTable({ rows = [] }) {
  return (
    <div className="overflow-x-auto rounded-card border border-line bg-white">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead className="sticky top-0 bg-canvas text-xs text-muted">
          <tr>
            <th className="px-4 py-3 font-medium">Property</th><th className="px-4 py-3 text-right font-medium">Units</th>
            <th className="px-4 py-3 text-right font-medium">Ownership</th><th className="px-4 py-3 text-right font-medium">Invested</th>
            <th className="px-4 py-3 text-right font-medium">Est. value</th><th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 text-right font-medium">Payout</th><th className="px-4 py-3 text-right font-medium">ROI</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((r) => {
            // Display-only ROI from backend-provided payout. Backend remains source of truth.
            const roi = r.payoutAmount != null && r.amount ? ((r.payoutAmount - r.amount) / r.amount) * 100 : null;
            return (
              <tr key={r.id} className="hover:bg-canvas/70">
                <td className="px-4 py-3"><Link to={`/properties/${r.propertyId}`} className="font-semibold text-navy hover:underline">{r.title}</Link><p className="text-xs text-muted">{r.city}</p></td>
                <td className="px-4 py-3 text-right">{r.units}</td>
                <td className="px-4 py-3 text-right">{r.ownershipPct != null ? formatPct(r.ownershipPct, 2) : '—'}</td>
                <td className="px-4 py-3 text-right font-medium">{formatINR(r.amount)}</td>
                <td className="px-4 py-3 text-right">{r.currentValue != null ? formatINR(r.currentValue) : '—'}</td>
                <td className="px-4 py-3"><StatusBadge status={r.propertyStatus} /></td>
                <td className="px-4 py-3 text-right">{r.payoutAmount != null ? formatINR(r.payoutAmount) : '—'}</td>
                <td className={cn('px-4 py-3 text-right font-semibold', roi == null ? 'text-muted' : roi < 0 ? 'text-danger' : 'text-emerald-dark')}>{roi == null ? '—' : `${roi >= 0 ? '+' : ''}${roi.toFixed(1)}%`}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
