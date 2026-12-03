import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { Wallet as WalletIcon, FlaskConical } from 'lucide-react';
import { walletApi } from '@/api/wallet';
import { Card, CardBody, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input, Select, Field } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState, ErrorState } from '@/components/common/States';
import { Pagination } from '@/components/common/Pagination';
import { Chip } from '@/components/common/StatusBadge';
import { TransactionsTable } from '@/components/tables/TransactionsTable';
import { useWallet, useTransactions, useInvalidateMoney, asList } from '@/hooks/queries';
import { formatINR, rupeesToPaise } from '@/utils/formatINR';
import { cn } from '@/utils/cn';

const topupSchema = z.object({ amount: z.coerce.number({ invalid_type_error: 'Enter an amount' }).min(100, 'Minimum top-up is ₹100').max(1000000, 'Maximum top-up is ₹10,00,000') });
const withdrawSchema = z.object({
  amount: z.coerce.number({ invalid_type_error: 'Enter an amount' }).min(100, 'Minimum withdrawal is ₹100'),
  accountName: z.string().trim().min(2, 'Enter the account holder name'),
  accountNumber: z.string().regex(/^\d{9,18}$/, 'Account number must be 9–18 digits'),
  ifsc: z.string().regex(/^[A-Z]{4}0[A-Z0-9]{6}$/i, 'Enter a valid IFSC (e.g. HDFC0001234)'),
});

const loadRazorpay = () => new Promise((res, rej) => {
  if (window.Razorpay) return res();
  const s = document.createElement('script');
  s.src = 'https://checkout.razorpay.com/v1/checkout.js';
  s.onload = res; s.onerror = () => rej(new Error('Could not load Razorpay checkout'));
  document.body.appendChild(s);
});

function TopUp({ onDone }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(topupSchema) });
  const [mock, setMock] = useState(false);
  const m = useMutation({
    mutationFn: async ({ amount }) => {
      // Contract ASSUMED (see README): order -> (Razorpay checkout | mock) -> verify.
      const order = await walletApi.createTopupOrder(rupeesToPaise(amount));
      const orderId = order.orderId || order.id;
      const key = order.keyId || order.key;
      if (order.mock || !key) {
        setMock(true);
        return walletApi.verifyTopup({ orderId, paymentId: `mock_${Date.now()}`, signature: 'mock', mock: true });
      }
      await loadRazorpay();
      return new Promise((resolve, reject) => {
        const rz = new window.Razorpay({
          key, amount: order.amount, currency: 'INR', order_id: orderId, name: 'Assetsquare (test mode)',
          handler: (r) => walletApi.verifyTopup({ orderId: r.razorpay_order_id, paymentId: r.razorpay_payment_id, signature: r.razorpay_signature }).then(resolve, reject),
          modal: { ondismiss: () => reject(new Error('Payment cancelled')) },
        });
        rz.open();
      });
    },
    onSuccess: () => { toast.success('Money added to your wallet'); reset(); onDone(); },
    onError: (e) => toast.error(e.message),
  });
  return (
    <Card><CardBody>
      <CardTitle className="text-lg">Add money</CardTitle>
      <p className="mt-2 flex items-center gap-2 rounded-lg bg-amber-50 p-2.5 text-xs text-amber-800"><FlaskConical className="h-4 w-4 shrink-0" />Test mode only. Payments are simulated — no real money moves{mock ? ' (mock gateway in use)' : ''}.</p>
      <form className="mt-4 space-y-3" onSubmit={handleSubmit((v) => m.mutate(v))} noValidate>
        <Field label="Amount (₹)" htmlFor="topup" error={errors.amount?.message}><Input id="topup" type="number" inputMode="numeric" placeholder="50000" {...register('amount')} /></Field>
        <Button type="submit" variant="gold" loading={m.isPending} className="w-full">Add money</Button>
      </form>
    </CardBody></Card>
  );
}

function Withdraw({ onDone }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(withdrawSchema) });
  const m = useMutation({
    mutationFn: (v) => walletApi.withdraw({ amount: rupeesToPaise(v.amount), bankDetails: { accountName: v.accountName, accountNumber: v.accountNumber, ifsc: v.ifsc.toUpperCase() } }),
    onSuccess: () => { toast.success('Withdrawal requested. An admin will review it.'); reset(); onDone(); },
    onError: (e) => toast.error(e.message),
  });
  return (
    <Card><CardBody>
      <CardTitle className="text-lg">Request withdrawal</CardTitle>
      <p className="mt-1 text-xs text-muted">Use dummy bank details only. Requests are approved by an admin.</p>
      <form className="mt-4 space-y-3" onSubmit={handleSubmit((v) => m.mutate(v))} noValidate>
        <Field label="Amount (₹)" htmlFor="wd-amt" error={errors.amount?.message}><Input id="wd-amt" type="number" inputMode="numeric" {...register('amount')} /></Field>
        <Field label="Account holder" htmlFor="wd-name" error={errors.accountName?.message}><Input id="wd-name" {...register('accountName')} /></Field>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Account number" htmlFor="wd-acc" error={errors.accountNumber?.message}><Input id="wd-acc" inputMode="numeric" {...register('accountNumber')} /></Field>
          <Field label="IFSC" htmlFor="wd-ifsc" error={errors.ifsc?.message}><Input id="wd-ifsc" className="uppercase" {...register('ifsc')} /></Field>
        </div>
        <Button type="submit" variant="outline" loading={m.isPending} className="w-full">Request withdrawal</Button>
      </form>
    </CardBody></Card>
  );
}

export default function Wallet() {
  const wallet = useWallet();
  const invalidate = useInvalidateMoney();
  const [tab, setTab] = useState('all');
  const [type, setType] = useState('');
  const [page, setPage] = useState(1);
  const params = { type: tab === 'payouts' ? 'PAYOUT' : type, page, limit: 10, sort: '-createdAt' };
  const tx = useTransactions(params);
  const items = asList(tx.data);
  const balance = wallet.data?.balance ?? wallet.data?.walletBalance;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-navy">Wallet</h1>
      <Card className="bg-navy text-white"><CardBody className="flex items-center gap-4">
        <WalletIcon className="h-10 w-10 text-gold" aria-hidden />
        <div><p className="text-sm text-white/70">Available balance</p>
          {wallet.isLoading ? <Skeleton className="mt-1 h-9 w-40 bg-white/20" /> : wallet.isError ? <p className="text-sm text-red-200">Couldn’t load balance</p> : <p className="text-3xl font-bold">{formatINR(balance, { decimals: true })}</p>}
        </div>
      </CardBody></Card>

      <div className="grid gap-6 lg:grid-cols-2"><TopUp onDone={invalidate} /><Withdraw onDone={invalidate} /></div>

      <section>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div role="tablist" className="inline-flex rounded-lg bg-white p-1 ring-1 ring-line">
            {[['all', 'Transactions'], ['payouts', 'Payout history']].map(([k, l]) => (
              <button key={k} role="tab" aria-selected={tab === k} onClick={() => { setTab(k); setPage(1); }} className={cn('rounded-md px-4 py-1.5 text-sm font-medium', tab === k ? 'bg-navy text-white' : 'text-muted hover:text-navy')}>{l}</button>
            ))}
          </div>
          {tab === 'all' && (
            <Select aria-label="Filter by type" className="h-9 w-48" value={type} onChange={(e) => { setType(e.target.value); setPage(1); }}>
              <option value="">All types</option>
              {['TOPUP', 'INVESTMENT', 'PAYOUT', 'REFUND', 'COMMISSION', 'WITHDRAWAL', 'FEE'].map((t) => <option key={t} value={t}>{t.charAt(0) + t.slice(1).toLowerCase()}</option>)}
            </Select>
          )}
        </div>
        {tx.isLoading ? <Skeleton className="h-52 w-full" /> : tx.isError ? <ErrorState error={tx.error} onRetry={tx.refetch} /> :
          items.length === 0 ? <EmptyState title={tab === 'payouts' ? 'No payouts yet' : 'No transactions found'} message={tab === 'payouts' ? 'Payouts are credited here after a property you own is sold.' : 'Add money or invest to see activity here.'} /> :
          <><TransactionsTable items={items} /><Pagination page={tx.data?.page || 1} totalPages={tx.data?.totalPages || 1} onChange={setPage} /></>}
        <p className="mt-3 text-xs text-muted">Withdrawal request status is shown once the backend exposes a list endpoint for your requests (currently admin-only).</p>
      </section>
    </div>
  );
}
