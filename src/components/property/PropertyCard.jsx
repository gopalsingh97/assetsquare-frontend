import { Link } from 'react-router-dom';
import { MapPin, TrendingUp, Percent } from 'lucide-react';
import { StatusBadge } from '@/components/common/StatusBadge';
import { PropertyImage } from './PropertyImage';
import { FundingProgress } from './FundingProgress';
import { Button } from '@/components/ui/button';
import { formatCompactINR, formatINR } from '@/utils/formatINR';
import { typeLabel } from '@/utils/statusConfig';

const Metric = ({ label, value }) => (
  <div>
    <p className="text-xs text-muted">{label}</p>
    <p className="text-sm font-semibold text-ink">{value}</p>
  </div>
);

export function PropertyCard({ property: p }) {
  const minInvest = (p.minUnits || 1) * (p.unitPrice || 0);
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-white shadow-card transition-shadow hover:shadow-lg">
      <Link to={`/properties/${p._id}`} className="relative block" aria-label={`View ${p.title}`}>
        <PropertyImage src={p.images?.[0]?.url} type={p.type} alt={p.title} className="h-52 w-full" />
        <div className="absolute left-3 top-3"><StatusBadge status={p.status} className="bg-white/95 shadow-sm" /></div>
        <span className="absolute bottom-3 left-3 rounded-md bg-navy-deep/85 px-2 py-1 text-xs font-medium text-white">{typeLabel(p.type)}</span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-1 text-lg font-semibold text-navy">{p.title}</h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-muted"><MapPin className="h-3.5 w-3.5" aria-hidden />{p.city}{p.state ? `, ${p.state}` : ''}</p>

        <div className="mt-4 grid grid-cols-3 gap-3 border-y border-line py-3">
          <Metric label="Valuation" value={formatCompactINR(p.valuation)} />
          <Metric label="Price / unit" value={formatINR(p.unitPrice)} />
          <Metric label="Min. invest" value={formatCompactINR(minInvest)} />
        </div>

        <div className="mt-4"><FundingProgress property={p} compact /></div>

        <div className="mt-4 flex gap-5 text-sm">
          <span className="flex items-center gap-1.5 text-emerald-dark"><TrendingUp className="h-4 w-4" aria-hidden />{p.expectedAppreciationPct ?? 0}% / yr appreciation</span>
        </div>
        <div className="mt-1 flex items-center gap-1.5 text-sm text-gold-dark"><Percent className="h-4 w-4" aria-hidden />{p.rentalYieldPct ?? 0}% rental yield</div>

        <Link to={`/properties/${p._id}`} className="mt-5">
          <Button variant="outline" className="w-full">View details</Button>
        </Link>
      </div>
    </article>
  );
}

export const PropertyCardSkeleton = () => (
  <div className="h-[28rem] animate-pulse rounded-card border border-line bg-white">
    <div className="h-52 bg-gray-200" />
    <div className="space-y-3 p-5"><div className="h-5 w-2/3 rounded bg-gray-200" /><div className="h-4 w-1/3 rounded bg-gray-200" /><div className="h-16 rounded bg-gray-100" /></div>
  </div>
);
