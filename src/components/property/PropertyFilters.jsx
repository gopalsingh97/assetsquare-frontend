import { Search, X } from 'lucide-react';
import { Input, Select, Field } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { PROPERTY_TYPES, typeLabel, FEATURES } from '@/utils/statusConfig';

export const SORT_OPTIONS = [
  { value: '-createdAt', label: 'Newest first' },
  { value: 'unitPrice', label: 'Price per unit: low to high' },
  { value: '-unitPrice', label: 'Price per unit: high to low' },
  { value: '-expectedAppreciationPct', label: 'Highest appreciation' },
  { value: '-rentalYieldPct', label: 'Highest rental yield' },
];

// `values` and `onChange(partial)` are controlled by the Marketplace page (URL-synced).
export function PropertyFilters({ values, onChange, onReset }) {
  const set = (k) => (e) => onChange({ [k]: e.target.value });
  return (
    <aside className="space-y-4 rounded-card border border-line bg-white p-5 shadow-card" aria-label="Filters">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-navy">Filters</h2>
        <button onClick={onReset} className="flex items-center gap-1 text-xs font-medium text-muted hover:text-danger"><X className="h-3 w-3" />Clear all</button>
      </div>

      <Field label="Search" htmlFor="f-search">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-muted" aria-hidden />
          <Input id="f-search" className="pl-9" placeholder="Name, locality…" value={values.search} onChange={set('search')} />
        </div>
      </Field>
      <Field label="City" htmlFor="f-city"><Input id="f-city" placeholder="e.g. Noida" value={values.city} onChange={set('city')} /></Field>
      <Field label="Property type" htmlFor="f-type">
        <Select id="f-type" value={values.type} onChange={set('type')}>
          <option value="">All types</option>
          {PROPERTY_TYPES.map((t) => <option key={t} value={t}>{typeLabel(t)}</option>)}
        </Select>
      </Field>
      <Field label="Status" htmlFor="f-status">
        <Select id="f-status" value={values.status} onChange={set('status')}>
          <option value="">Live &amp; funded</option>
          <option value="LIVE">Live — open to invest</option>
          <option value="FUNDED">Funded</option>
        </Select>
      </Field>
      <div>
        <span className="label">Price per unit (₹)</span>
        <div className="grid grid-cols-2 gap-2">
          <Input type="number" min="0" inputMode="numeric" placeholder="Min" aria-label="Minimum price per unit" value={values.minPrice} onChange={set('minPrice')} />
          <Input type="number" min="0" inputMode="numeric" placeholder="Max" aria-label="Maximum price per unit" value={values.maxPrice} onChange={set('maxPrice')} />
        </div>
      </div>
      {FEATURES.fundingFilter && (
        <Field label="Funding progress" htmlFor="f-fund">
          <Select id="f-fund" value={values.funding} onChange={set('funding')}>
            <option value="">Any</option>
            <option value="0-25">Under 25%</option>
            <option value="25-75">25% – 75%</option>
            <option value="75-100">Over 75%</option>
          </Select>
        </Field>
      )}
      <Button variant="ghost" className="w-full lg:hidden" onClick={onReset}>Reset</Button>
    </aside>
  );
}
