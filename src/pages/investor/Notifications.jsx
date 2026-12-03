import { Link } from 'react-router-dom';
import { Bell } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState, ErrorState } from '@/components/common/States';
import { useNotifications, useMarkRead, asList } from '@/hooks/queries';
import { formatDate } from '@/utils/formatINR';
import { cn } from '@/utils/cn';

export default function Notifications() {
  const { data, isLoading, isError, error, refetch } = useNotifications({ limit: 50 });
  const mark = useMarkRead();
  const items = asList(data);
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold text-navy">Notifications</h1>
      {isLoading ? <Skeleton className="h-40 w-full" /> : isError ? <ErrorState error={error} onRetry={refetch} /> :
        items.length === 0 ? <EmptyState icon={Bell} title="You’re all caught up" message="Approvals, funding updates and payouts will appear here." /> : (
        <Card><ul className="divide-y divide-line">
          {items.map((n) => {
            const body = (<><p className={cn('text-sm', !n.read ? 'font-semibold text-navy' : 'font-medium')}>{!n.read && <span className="mr-2 inline-block h-2 w-2 rounded-full bg-gold" aria-label="unread" />}{n.title}</p><p className="mt-0.5 text-sm text-muted">{n.body}</p><p className="mt-1 text-xs text-muted">{formatDate(n.createdAt)}</p></>);
            return (
              <li key={n._id} className="flex items-start justify-between gap-4 px-5 py-4">
                {n.link ? <Link to={n.link} onClick={() => !n.read && mark.mutate(n._id)} className="min-w-0 flex-1">{body}</Link> : <div className="min-w-0 flex-1">{body}</div>}
                {!n.read && <button onClick={() => mark.mutate(n._id)} className="shrink-0 text-xs font-semibold text-navy hover:text-gold-dark">Mark read</button>}
              </li>
            );
          })}
        </ul></Card>
      )}
    </div>
  );
}
