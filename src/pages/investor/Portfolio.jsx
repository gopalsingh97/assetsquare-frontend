import { Link } from 'react-router-dom';
import { PieChart } from 'lucide-react';
import { HoldingsTable } from '@/components/tables/HoldingsTable';
import { EmptyState, ErrorState } from '@/components/common/States';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { useMyInvestments, asList, normalizeInvestment } from '@/hooks/queries';

export default function Portfolio() {
  const { data, isLoading, isError, error, refetch } = useMyInvestments();
  const rows = asList(data).map(normalizeInvestment);
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-navy">My portfolio</h1><p className="text-sm text-muted">Every property you own units in.</p></div>
      {isLoading ? <Skeleton className="h-48 w-full" /> : isError ? <ErrorState error={error} onRetry={refetch} /> :
        rows.length === 0 ? <EmptyState icon={PieChart} title="No holdings yet" message="Once you invest, your units, ownership and payouts show up here." action={<Link to="/properties"><Button variant="gold">Browse properties</Button></Link>} /> :
        <HoldingsTable rows={rows} />}
    </div>
  );
}
