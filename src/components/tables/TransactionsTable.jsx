import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { formatINR, formatDate } from '@/utils/formatINR';
import { cn } from '@/utils/cn';

const TYPE_LABEL = { TOPUP: 'Wallet top-up', INVESTMENT: 'Investment', PAYOUT: 'Sale payout', REFUND: 'Refund', COMMISSION: 'Commission', WITHDRAWAL: 'Withdrawal', FEE: 'Fee' };
export const txLabel = (t) => TYPE_LABEL[t] || t;

export function TransactionsTable({ items = [] }) {
  return (
    <div className="overflow-x-auto rounded-card border border-line bg-white">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead className="sticky top-0 bg-canvas text-xs text-muted">
          <tr><th className="px-4 py-3 font-medium">Date</th><th className="px-4 py-3 font-medium">Type</th><th className="px-4 py-3 text-right font-medium">Amount</th><th className="px-4 py-3 text-right font-medium">Balance after</th></tr>
        </thead>
        <tbody className="divide-y divide-line">
          {items.map((t) => {
            const credit = t.direction === 'CREDIT';
            return (
              <tr key={t._id} className="hover:bg-canvas/70">
                <td className="whitespace-nowrap px-4 py-3 text-muted">{formatDate(t.createdAt)}</td>
                <td className="px-4 py-3 font-medium">
                  <span className="inline-flex items-center gap-2">
                    {credit ? <ArrowDownLeft className="h-4 w-4 text-emerald" aria-hidden /> : <ArrowUpRight className="h-4 w-4 text-danger" aria-hidden />}
                    {txLabel(t.type)}
                    <span className="sr-only">{credit ? 'credit' : 'debit'}</span>
                  </span>
                </td>
                <td className={cn('px-4 py-3 text-right font-semibold', credit ? 'text-emerald-dark' : 'text-danger')}>{credit ? '+' : '−'}{formatINR(t.amount, { decimals: true })}</td>
                <td className="px-4 py-3 text-right text-muted">{t.balanceAfter != null ? formatINR(t.balanceAfter, { decimals: true }) : '—'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
