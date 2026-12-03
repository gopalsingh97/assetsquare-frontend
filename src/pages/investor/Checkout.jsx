import { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, AlertCircle, ShieldAlert, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { Card, CardBody, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner, ErrorState } from '@/components/common/States';
import { StatusBadge } from '@/components/common/StatusBadge';
import { FundingProgress } from '@/components/property/FundingProgress';
import { useProperty, useWallet, useInvest } from '@/hooks/queries';
import { useAuth } from '@/context/AuthContext';
import { formatINR, formatPct } from '@/utils/formatINR';

const Row = ({ k, v, strong }) => (
  <div className="flex items-center justify-between gap-4 py-2 text-sm"><dt className="text-muted">{k}</dt><dd className={strong ? 'text-lg font-bold text-navy' : 'font-semibold'}>{v}</dd></div>
);

export default function Checkout() {
  const { id } = useParams();
  const { user } = useAuth();
  const property = useProperty(id);
  const wallet = useWallet();
  const invest = useInvest();
  const [units, setUnits] = useState(null);
  const [agree, setAgree] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const p = property.data;
  const balance = wallet.data?.balance ?? wallet.data?.walletBalance ?? 0;
  const minUnits = p?.minUnits || 1;
  const remaining = p ? Math.max(0, p.totalUnits - p.unitsSold) : 0;
  const maxUnits = p ? Math.min(remaining, p.maxUnitsPerInvestor || remaining) : 0;
  const u = units ?? minUnits;

  // ESTIMATES for display only. The server recomputes everything and its response is what we show on success.
  const est = useMemo(() => p ? { amount: u * p.unitPrice, ownership: (u / p.totalUnits) * 100 } : { amount: 0, ownership: 0 }, [u, p]);
  const short = Math.max(0, est.amount - balance);
  const kycOk = !user?.kyc || user.kyc.status === 'APPROVED'; // backend enforces; this only improves the message
  const invalid = !p || u < minUnits || u > maxUnits || !Number.isInteger(u);

  if (property.isLoading || wallet.isLoading) return <Spinner label="Preparing checkout…" />;
  if (property.isError) return <ErrorState error={property.error} onRetry={property.refetch} />;

  const confirm = () => {
    setError(null);
    invest.mutate({ propertyId: p._id, units: u }, {
      onSuccess: (data) => { setConfirming(false); setResult(data); toast.success('Investment confirmed'); },
      onError: (e) => {
        setConfirming(false); setError(e);
        toast.error(e.message);
        if (e.code === 'INSUFFICIENT_UNITS') property.refetch();
      },
    });
  };

  if (result) {
    const inv = result.investment || {};
    return (
      <Card className="mx-auto max-w-lg"><CardBody className="text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-emerald" aria-hidden />
        <h1 className="mt-3 text-2xl font-bold text-navy">Investment confirmed</h1>
        <p className="mt-1 text-muted">{result._message || `You now own ${formatPct(inv.ownershipPct, 2)} of ${p.title}`}</p>
        <dl className="mt-6 divide-y divide-line rounded-lg bg-canvas px-4 text-left">
          <Row k="Units bought" v={inv.units} /><Row k="Amount debited" v={formatINR(inv.amount)} /><Row k="Your ownership" v={formatPct(inv.ownershipPct, 2)} />
          {result.property && <Row k="Property funding" v={formatPct(result.property.fundingPct)} />}
          {result.walletBalance != null && <Row k="Wallet balance" v={formatINR(result.walletBalance)} />}
        </dl>
        <div className="mt-6 flex gap-3"><Link to="/investor/portfolio" className="flex-1"><Button className="w-full">View portfolio</Button></Link><Link to="/properties" className="flex-1"><Button variant="outline" className="w-full">Browse more</Button></Link></div>
      </CardBody></Card>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div><Link to={`/properties/${p._id}`} className="text-sm text-muted hover:text-navy">← Back to property</Link><h1 className="mt-1 text-2xl font-bold text-navy">Invest in {p.title}</h1></div>

      {p.status !== 'LIVE' && <p role="alert" className="flex items-center gap-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-800"><AlertCircle className="h-4 w-4" />This property is {p.status.toLowerCase().replace('_', ' ')} and isn’t open for new investments.</p>}
      {!kycOk && <p role="alert" className="flex items-center gap-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-800"><ShieldAlert className="h-4 w-4" />Your KYC isn’t approved yet. <Link to="/investor/kyc" className="font-semibold underline">Complete KYC</Link> to invest.</p>}
      {error && <p role="alert" className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-danger"><AlertCircle className="h-4 w-4" />{error.message}</p>}

      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <Card><CardBody className="space-y-6">
          <div className="flex items-center justify-between"><CardTitle className="text-lg">Choose units</CardTitle><StatusBadge status={p.status} /></div>
          <div>
            <label htmlFor="units" className="label">Number of units</label>
            <div className="flex items-center gap-4">
              <input aria-label="Units slider" type="range" min={minUnits} max={Math.max(minUnits, maxUnits)} value={u} onChange={(e) => setUnits(Number(e.target.value))} className="w-full accent-navy" disabled={maxUnits < minUnits} />
              <Input id="units" type="number" className="w-28" min={minUnits} max={maxUnits} value={u} onChange={(e) => setUnits(Math.floor(Number(e.target.value)) || 0)} />
            </div>
            <p className="mt-1 text-xs text-muted">Min {minUnits} · {remaining.toLocaleString('en-IN')} units available{p.maxUnitsPerInvestor ? ` · max ${p.maxUnitsPerInvestor} per investor` : ''}</p>
            {u > maxUnits && <p role="alert" className="mt-1 text-xs font-medium text-danger">You can buy at most {maxUnits} units.</p>}
            {u < minUnits && <p role="alert" className="mt-1 text-xs font-medium text-danger">Minimum is {minUnits} {minUnits === 1 ? 'unit' : 'units'}.</p>}
          </div>
          <FundingProgress property={p} />
        </CardBody></Card>

        <Card className="h-fit"><CardBody>
          <CardTitle className="text-lg">Investment summary</CardTitle>
          <dl className="mt-3 divide-y divide-line">
            <Row k="Price per unit" v={formatINR(p.unitPrice)} />
            <Row k="Units" v={u || 0} />
            <Row k="Total (estimate)" v={formatINR(est.amount)} strong />
            <Row k="Ownership (estimate)" v={formatPct(est.ownership, 3)} />
            <Row k="Wallet balance" v={formatINR(balance)} />
          </dl>
          {short > 0 && (
            <p role="alert" className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-danger">Your wallet is short by {formatINR(short)}. <Link to="/investor/wallet" className="font-semibold underline">Add money</Link></p>
          )}
          <label className="mt-4 flex items-start gap-2 text-sm"><input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 h-4 w-4 accent-navy" />I understand this is an academic project and I accept the terms of this investment.</label>
          <Button variant="gold" size="lg" className="mt-4 w-full" disabled={invalid || !agree || short > 0 || p.status !== 'LIVE' || !kycOk} onClick={() => setConfirming(true)}>Review &amp; confirm</Button>
          <p className="mt-2 text-xs text-muted">Final amount and ownership are calculated and confirmed by the server.</p>
        </CardBody></Card>
      </div>

      {confirming && (
        <div role="dialog" aria-modal="true" aria-labelledby="cm-title" className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4">
          <Card className="w-full max-w-md"><CardBody>
            <div className="flex items-start justify-between"><h2 id="cm-title" className="text-lg font-bold text-navy">Confirm investment</h2><button onClick={() => setConfirming(false)} aria-label="Close" disabled={invest.isPending}><X className="h-5 w-5" /></button></div>
            <p className="mt-2 text-sm text-muted">You’re about to buy <b>{u} units</b> of <b>{p.title}</b> for about <b>{formatINR(est.amount)}</b>. This will be debited from your wallet.</p>
            <div className="mt-5 flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setConfirming(false)} disabled={invest.isPending}>Cancel</Button>
              <Button variant="gold" className="flex-1" loading={invest.isPending} onClick={confirm}>Confirm</Button>
            </div>
          </CardBody></Card>
        </div>
      )}
    </div>
  );
}
