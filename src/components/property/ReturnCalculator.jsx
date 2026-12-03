import { useState } from 'react';
import { Card, CardBody, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { formatINR, rupeesToPaise, formatPct } from '@/utils/formatINR';

// Illustrative estimator ONLY (PS12 §12: "projectedValue ... calculator only").
// The real investment amount / ownership are always computed by the server at checkout.
export function ReturnCalculator({ property: p }) {
  const defaultYears = Math.max(1, Math.round((p.holdingPeriodMonths || 24) / 12));
  const [amount, setAmount] = useState(String(Math.max(1, (p.minUnits || 1) * ((p.unitPrice || 100000) / 100))));
  const [years, setYears] = useState(defaultYears);

  const amt = rupeesToPaise(amount);
  const ownership = p.valuation ? (amt / p.valuation) * 100 : 0;
  const appr = p.expectedAppreciationPct || 0;
  const projected = amt * Math.pow(1 + appr / 100, years);
  const rent = amt * ((p.rentalYieldPct || 0) / 100) * years;

  return (
    <Card>
      <CardBody>
        <CardTitle className="text-lg">Return calculator</CardTitle>
        <p className="mt-1 text-sm text-muted">See what an investment could grow to. This is an estimate, not a promise.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="calc-amount" className="label">Investment amount (₹)</label>
            <Input id="calc-amount" type="number" min="0" inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </div>
          <div>
            <label htmlFor="calc-years" className="label">Holding period: {years} {years === 1 ? 'year' : 'years'}</label>
            <input id="calc-years" type="range" min="1" max="10" value={years} onChange={(e) => setYears(Number(e.target.value))} className="mt-3 w-full accent-navy" />
          </div>
        </div>
        <dl className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg bg-canvas p-3"><dt className="text-xs text-muted">Your ownership</dt><dd className="text-lg font-bold text-navy">{ownership.toFixed(3)}%</dd></div>
          <div className="rounded-lg bg-canvas p-3"><dt className="text-xs text-muted">Value after {years}y ({formatPct(appr, 0)}/yr)</dt><dd className="text-lg font-bold text-emerald-dark">{formatINR(projected)}</dd></div>
          <div className="rounded-lg bg-canvas p-3"><dt className="text-xs text-muted">Rental income (est.)</dt><dd className="text-lg font-bold text-gold-dark">{formatINR(rent)}</dd></div>
        </dl>
      </CardBody>
    </Card>
  );
}
