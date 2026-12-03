import { AlertTriangle, Inbox, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Spinner = ({ label = 'Loading…' }) => (
  <div className="flex items-center justify-center gap-2 py-16 text-muted" role="status">
    <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> <span className="text-sm">{label}</span>
  </div>
);

export const EmptyState = ({ icon: Icon = Inbox, title, message, action }) => (
  <div className="flex flex-col items-center rounded-card border border-dashed border-line bg-white px-6 py-14 text-center">
    <div className="mb-3 rounded-full bg-navy/5 p-3"><Icon className="h-6 w-6 text-navy" aria-hidden /></div>
    <h3 className="text-base font-semibold text-navy">{title}</h3>
    {message && <p className="mt-1 max-w-sm text-sm text-muted">{message}</p>}
    {action && <div className="mt-4">{action}</div>}
  </div>
);

export const ErrorState = ({ error, onRetry }) => (
  <div role="alert" className="flex flex-col items-center rounded-card border border-red-200 bg-red-50 px-6 py-10 text-center">
    <AlertTriangle className="mb-2 h-6 w-6 text-danger" aria-hidden />
    <p className="text-sm font-semibold text-danger">Couldn’t load this data</p>
    <p className="mt-1 max-w-md text-sm text-red-800">{error?.message || 'Check your connection and that the API server is running.'}</p>
    {onRetry && <Button variant="outline" size="sm" className="mt-4" onClick={onRetry}>Try again</Button>}
  </div>
);
