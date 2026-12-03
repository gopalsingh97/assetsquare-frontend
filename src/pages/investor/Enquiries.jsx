import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { MessageSquare } from 'lucide-react';
import { enquiriesApi } from '@/api/enquiries';
import { Card, CardBody } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState, ErrorState } from '@/components/common/States';
import { useEnquiries, asList } from '@/hooks/queries';
import { formatDate } from '@/utils/formatINR';
import { cn } from '@/utils/cn';

function Thread({ e }) {
  const [text, setText] = useState('');
  const qc = useQueryClient();
  const m = useMutation({
    mutationFn: () => enquiriesApi.reply(e._id, text.trim()),
    onSuccess: () => { setText(''); qc.invalidateQueries({ queryKey: ['enquiries'] }); },
    onError: (err) => toast.error(err.message),
  });
  const title = e.propertyId?.title || e.property?.title || 'Property enquiry';
  return (
    <Card><CardBody>
      <div className="flex items-center justify-between"><h2 className="font-semibold text-navy">{title}</h2>{e.status && <span className="text-xs text-muted">{e.status}</span>}</div>
      <ul className="mt-4 space-y-3">
        {(e.messages || []).map((msg, i) => {
          const mine = String(msg.from).toUpperCase().includes('INVESTOR');
          return <li key={i} className={cn('max-w-[85%] rounded-lg px-3 py-2 text-sm', mine ? 'ml-auto bg-navy text-white' : 'bg-canvas')}><p>{msg.text}</p><p className={cn('mt-1 text-[11px]', mine ? 'text-white/60' : 'text-muted')}>{formatDate(msg.at)}</p></li>;
        })}
      </ul>
      <form className="mt-4 flex gap-2" onSubmit={(ev) => { ev.preventDefault(); if (text.trim()) m.mutate(); }}>
        <Input aria-label="Reply" placeholder="Write a reply…" value={text} onChange={(ev) => setText(ev.target.value)} />
        <Button type="submit" loading={m.isPending} disabled={!text.trim()}>Send</Button>
      </form>
    </CardBody></Card>
  );
}

export default function Enquiries() {
  const { data, isLoading, isError, error, refetch } = useEnquiries();
  const items = asList(data);
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold text-navy">My enquiries</h1>
      {isLoading ? <Skeleton className="h-40 w-full" /> : isError ? <ErrorState error={error} onRetry={refetch} /> :
        items.length === 0 ? <EmptyState icon={MessageSquare} title="No enquiries yet" message="Ask a broker a question from any property page. Replies show up here." /> :
        items.map((e) => <Thread key={e._id} e={e} />)}
    </div>
  );
}
