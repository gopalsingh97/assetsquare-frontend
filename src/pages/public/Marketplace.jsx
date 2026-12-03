import { useSearchParams } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { SlidersHorizontal, Building2 } from 'lucide-react';
import { PropertyCard, PropertyCardSkeleton } from '@/components/property/PropertyCard';
import { PropertyFilters, SORT_OPTIONS } from '@/components/property/PropertyFilters';
import { Pagination } from '@/components/common/Pagination';
import { ErrorState, EmptyState } from '@/components/common/States';
import { Select } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useProperties, asList } from '@/hooks/queries';
import { rupeesToPaise } from '@/utils/formatINR';
import { IMG } from '@/assets/images';

const KEYS = ['search', 'city', 'type', 'status', 'minPrice', 'maxPrice', 'funding', 'sort', 'page'];
const LIMIT = 9;

export default function Marketplace() {
  const [sp, setSp] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const v = Object.fromEntries(KEYS.map((k) => [k, sp.get(k) || '']));

  // Debounce text inputs so we don't hit the API on every keystroke.
  const timer = useRef(null);
  const [local, setLocal] = useState(v);
  useEffect(() => setLocal(v), [sp]); // eslint-disable-line react-hooks/exhaustive-deps
  const update = (partial, resetPage = true) => {
    const next = { ...local, ...partial, ...(resetPage ? { page: '' } : {}) };
    setLocal(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const params = {};
      KEYS.forEach((k) => next[k] && (params[k] = next[k]));
      setSp(params, { replace: true });
    }, 350);
  };

  const [minF, maxF] = v.funding ? v.funding.split('-') : [];
  const query = {
    search: v.search, city: v.city, type: v.type, status: v.status,
    minPrice: v.minPrice ? rupeesToPaise(v.minPrice) : '', // API assumed to take paise (see README)
    maxPrice: v.maxPrice ? rupeesToPaise(v.maxPrice) : '',
    minFunding: minF, maxFunding: maxF,
    sort: v.sort || '-createdAt', page: v.page || 1, limit: LIMIT,
  };
  const { data, isLoading, isError, error, refetch, isFetching } = useProperties(query);
  const items = asList(data);

  return (
    <>
      <div className="bg-navy-deep bg-cover bg-center py-14" style={{ backgroundImage: `linear-gradient(90deg, rgba(8,23,45,.95), rgba(8,23,45,.7)), url(${IMG.market})` }}>
        <div className="container-page">
          <h1 className="font-serif text-3xl text-white sm:text-4xl">Browse properties</h1>
          <p className="mt-2 text-white/70">Live and fully funded properties you can follow or invest in.</p>
        </div>
      </div>

      <div className="container-page py-8">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <div className={showFilters ? 'block' : 'hidden lg:block'}>
            <PropertyFilters values={local} onChange={update} onReset={() => { setLocal(Object.fromEntries(KEYS.map((k) => [k, '']))); setSp({}); }} />
          </div>

          <section aria-live="polite">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted">{isLoading ? 'Loading…' : `${data?.total ?? items.length} properties`}{isFetching && !isLoading ? ' · updating' : ''}</p>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" className="lg:hidden" onClick={() => setShowFilters((s) => !s)}><SlidersHorizontal className="h-4 w-4" />Filters</Button>
                <Select aria-label="Sort properties" className="h-9 w-56" value={local.sort || '-createdAt'} onChange={(e) => update({ sort: e.target.value })}>
                  {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </Select>
              </div>
            </div>

            {isLoading ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <PropertyCardSkeleton key={i} />)}</div>
            ) : isError ? (
              <ErrorState error={error} onRetry={refetch} />
            ) : items.length === 0 ? (
              <EmptyState icon={Building2} title="No properties match your filters" message="Try a different city or widen the price range." action={<Button variant="outline" onClick={() => { setSp({}); }}>Clear filters</Button>} />
            ) : (
              <>
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">{items.map((p) => <PropertyCard key={p._id} property={p} />)}</div>
                <Pagination page={data?.page || 1} totalPages={data?.totalPages || 1} onChange={(p) => { setSp({ ...Object.fromEntries(sp), page: String(p) }); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
              </>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
