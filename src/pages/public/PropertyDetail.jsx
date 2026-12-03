import { Link, useParams } from 'react-router-dom';
import { MapPin, FileText, Users, TrendingUp, Percent, Clock, Ruler, Lock } from 'lucide-react';
import { Gallery } from '@/components/property/Gallery';
import { FundingProgress } from '@/components/property/FundingProgress';
import { ReturnCalculator } from '@/components/property/ReturnCalculator';
import { EnquiryForm } from '@/components/property/EnquiryForm';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Spinner, ErrorState } from '@/components/common/States';
import { Card, CardBody, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useProperty } from '@/hooks/queries';
import { useAuth } from '@/context/AuthContext';
import { formatINR, formatCompactINR } from '@/utils/formatINR';
import { typeLabel } from '@/utils/statusConfig';

const Metric = ({ icon: Icon, label, value }) => (
  <div className="rounded-lg bg-canvas p-4">
    <p className="flex items-center gap-1.5 text-xs text-muted">{Icon && <Icon className="h-3.5 w-3.5" aria-hidden />}{label}</p>
    <p className="mt-1 text-lg font-bold text-navy">{value}</p>
  </div>
);

function InvestPanel({ p }) {
  const { user, isAuthenticated } = useAuth();
  const remaining = (p.totalUnits || 0) - (p.unitsSold || 0);
  const minInvest = (p.minUnits || 1) * (p.unitPrice || 0);
  let cta;
  if (p.status !== 'LIVE') cta = <Button disabled className="w-full" size="lg">{p.status === 'FUNDED' ? 'Fully funded' : 'Not open for investment'}</Button>;
  else if (!isAuthenticated) cta = <Link to="/login" state={{ from: `/properties/${p._id}` }}><Button variant="gold" size="lg" className="w-full">Log in to invest</Button></Link>;
  else if (user.role !== 'INVESTOR') cta = <p className="rounded-lg bg-canvas p-3 text-sm text-muted"><Lock className="mr-1 inline h-4 w-4" />Only investor accounts can invest.</p>;
  else cta = <Link to={`/investor/invest/${p._id}`}><Button variant="gold" size="lg" className="w-full">Invest now</Button></Link>;

  return (
    <Card className="lg:sticky lg:top-24">
      <CardBody className="space-y-5">
        <div className="flex items-center justify-between"><CardTitle className="text-lg">Invest in this property</CardTitle><StatusBadge status={p.status} /></div>
        <div><p className="text-xs text-muted">Price per unit</p><p className="text-3xl font-bold text-navy">{formatINR(p.unitPrice)}</p></div>
        <FundingProgress property={p} />
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between"><dt className="text-muted">Minimum investment</dt><dd className="font-semibold">{formatINR(minInvest)}</dd></div>
          <div className="flex justify-between"><dt className="text-muted">Units remaining</dt><dd className="font-semibold">{remaining.toLocaleString('en-IN')}</dd></div>
          <div className="flex justify-between"><dt className="text-muted">Investors</dt><dd className="font-semibold">{p.investorCount ?? 0}</dd></div>
        </dl>
        {cta}
      </CardBody>
    </Card>
  );
}

export default function PropertyDetail() {
  const { id } = useParams();
  const { data: p, isLoading, isError, error, refetch } = useProperty(id);

  if (isLoading) return <Spinner label="Loading property…" />;
  if (isError) return <div className="container-page py-16"><ErrorState error={error} onRetry={refetch} /></div>;

  const lat = p.geo?.lat, lng = p.geo?.lng;
  const mapSrc = lat != null && lng != null
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.01}%2C${lat - 0.006}%2C${lng + 0.01}%2C${lat + 0.006}&layer=mapnik&marker=${lat}%2C${lng}`
    : null;

  return (
    <div className="container-page py-8">
      <nav className="mb-4 text-sm text-muted" aria-label="Breadcrumb"><Link to="/properties" className="hover:text-navy">Properties</Link> / <span className="text-ink">{p.title}</span></nav>
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0 space-y-8">
          <Gallery images={p.images} title={p.title} type={p.type} />
          <header>
            <div className="flex flex-wrap items-center gap-3"><h1 className="text-2xl font-bold text-navy sm:text-3xl">{p.title}</h1><StatusBadge status={p.status} /></div>
            <p className="mt-2 flex items-center gap-1.5 text-muted"><MapPin className="h-4 w-4" aria-hidden />{[p.address, p.city, p.state, p.pincode].filter(Boolean).join(', ')}</p>
          </header>

          {p.status === 'REJECTED' && p.rejectionReason && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-danger">Rejected: {p.rejectionReason}</p>}

          <section aria-labelledby="metrics">
            <h2 id="metrics" className="mb-3 text-lg font-semibold text-navy">Key numbers</h2>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
              <Metric label="Property type" value={typeLabel(p.type)} />
              <Metric label="Total valuation" value={formatCompactINR(p.valuation)} />
              <Metric label="Total units" value={(p.totalUnits || 0).toLocaleString('en-IN')} />
              <Metric label="Price per unit" value={formatINR(p.unitPrice)} />
              <Metric label="Units sold" value={(p.unitsSold || 0).toLocaleString('en-IN')} />
              <Metric icon={Users} label="Investors" value={p.investorCount ?? 0} />
              <Metric icon={TrendingUp} label="Expected appreciation" value={`${p.expectedAppreciationPct ?? 0}% / yr`} />
              <Metric icon={Percent} label="Rental yield" value={`${p.rentalYieldPct ?? 0}%`} />
              <Metric icon={Clock} label="Holding period" value={p.holdingPeriodMonths ? `${p.holdingPeriodMonths} months` : '—'} />
              {p.areaSqft && <Metric icon={Ruler} label="Area" value={`${p.areaSqft.toLocaleString('en-IN')} sq ft`} />}
            </div>
            <div className="mt-5"><FundingProgress property={p} /></div>
          </section>

          <section aria-labelledby="about"><h2 id="about" className="mb-3 text-lg font-semibold text-navy">About this property</h2><p className="whitespace-pre-line leading-relaxed text-ink/80">{p.description}</p></section>

          <section aria-labelledby="docs">
            <h2 id="docs" className="mb-3 text-lg font-semibold text-navy">Documents</h2>
            {p.documents?.length ? (
              <ul className="grid gap-2 sm:grid-cols-2">
                {p.documents.map((d, i) => (
                  <li key={d.publicId || i}><a href={d.url} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-lg border border-line bg-white p-3 text-sm font-medium text-navy hover:border-gold"><FileText className="h-5 w-5 text-gold-dark" aria-hidden />{d.name || `Document ${i + 1}`}</a></li>
                ))}
              </ul>
            ) : <p className="text-sm text-muted">No documents have been uploaded for this property yet.</p>}
          </section>

          <section aria-labelledby="loc">
            <h2 id="loc" className="mb-3 text-lg font-semibold text-navy">Location</h2>
            {mapSrc ? <iframe title={`Map of ${p.title}`} src={mapSrc} className="h-72 w-full rounded-card border border-line" loading="lazy" /> : <p className="text-sm text-muted">Map coordinates are not available for this property.</p>}
          </section>

          <ReturnCalculator property={p} />
          <EnquiryForm propertyId={p._id} />
        </div>
        <div><InvestPanel p={p} /></div>
      </div>
    </div>
  );
}
