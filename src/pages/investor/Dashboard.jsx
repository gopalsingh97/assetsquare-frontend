
import { Link } from 'react-router-dom';
import {
  Wallet,
  TrendingUp,
  Banknote,
  Percent,
  Building2,
  Bell,
  PieChart as PieIcon,
} from 'lucide-react';

import PropertyComparison from '@/components/property/PropertyComparison';
import InvestmentGoalPlanner from '@/components/investor/InvestmentGoalPlanner';

import { Card, CardBody, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

import { ErrorState, EmptyState } from '@/components/common/States';

import { AllocationDonut } from '@/components/charts/AllocationDonut';
import { PerformanceChart } from '@/components/charts/PerformanceChart';

import { HoldingsTable } from '@/components/tables/HoldingsTable';
import { TransactionsTable } from '@/components/tables/TransactionsTable';

import {
  usePortfolioSummary,
  useMyInvestments,
  useTransactions,
  useNotifications,
  useWallet,
  asList,
  normalizeInvestment,
} from '@/hooks/queries';

import { useAuth } from '@/context/AuthContext';

import {
  formatINR,
  formatPct,
  formatDate,
} from '@/utils/formatINR';

import { cn } from '@/utils/cn';

// Helper function
const pick = (o, keys) =>
  keys.map((k) => o?.[k]).find((v) => v != null);

// KPI Card
function Kpi({ icon: Icon, label, value, tone, loading }) {
  return (
    <Card>
      <CardBody>
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted">{label}</p>
          <Icon
            className="h-4 w-4 text-gold-dark"
            aria-hidden
          />
        </div>

        {loading ? (
          <Skeleton className="mt-3 h-8 w-32" />
        ) : (
          <p className={cn('mt-2 text-2xl font-bold text-navy', tone)}>
            {value}
          </p>
        )}
      </CardBody>
    </Card>
  );
}

// Investor Dashboard
export default function Dashboard() {
  const { user } = useAuth();

  const summary = usePortfolioSummary();
  const inv = useMyInvestments();

  const tx = useTransactions({
    limit: 5,
    page: 1,
  });

  const notes = useNotifications({
    limit: 5,
  });

  const wallet = useWallet();

  const s = summary.data || {};

  const roi = pick(s, [
    'overallRoi',
    'roiPct',
    'roi',
  ]);

  const allocation = (
    pick(s, ['allocation']) || []
  ).map((a) => ({
    name: a.title || a.name || a.propertyTitle,
    value: a.amount ?? a.value ?? a.invested,
  }));

  const holdings = asList(inv.data).map(normalizeInvestment);

  const perf = holdings.map((h) => ({
    name: h.title,
    invested: h.amount,
    value: h.currentValue,
    payout: h.payoutAmount,
  }));

  const loading = summary.isLoading;

  return (
    <div className="space-y-8">

      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl font-bold text-navy">
          Welcome back
          {user?.name
            ? `, ${user.name.split(' ')[0]}`
            : ''}
        </h1>

        <p className="text-sm text-muted">
          Here’s how your portfolio looks today.
        </p>
      </div>

      {/* Portfolio Statistics */}
      {summary.isError ? (
        <ErrorState
          error={summary.error}
          onRetry={summary.refetch}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">

          <Kpi
            loading={loading}
            icon={Wallet}
            label="Total invested"
            value={formatINR(
              pick(s, ['totalInvested', 'invested'])
            )}
          />

          <Kpi
            loading={loading}
            icon={TrendingUp}
            label="Est. portfolio value"
            value={formatINR(
              pick(s, [
                'currentValue',
                'currentEstimatedValue',
                'estimatedValue',
              ])
            )}
          />

          <Kpi
            loading={loading}
            icon={Banknote}
            label="Total payouts"
            value={formatINR(
              pick(s, ['totalPayouts', 'payouts'])
            )}
          />

          <Kpi
            loading={loading}
            icon={Percent}
            label="Overall ROI"
            value={
              roi != null
                ? `${roi >= 0 ? '+' : ''}${formatPct(roi)}`
                : '—'
            }
            tone={
              roi < 0
                ? 'text-danger'
                : roi > 0
                  ? 'text-emerald-dark'
                  : ''
            }
          />

          <Kpi
            loading={loading}
            icon={Building2}
            label="Properties"
            value={
              pick(s, [
                'propertiesCount',
                'numberOfProperties',
                'properties',
              ]) ?? holdings.length
            }
          />

        </div>
      )}

      {/* Portfolio Content */}
      {!inv.isLoading && holdings.length === 0 ? (
        <EmptyState
          icon={PieIcon}
          title="You haven’t invested yet"
          message={`Add money to your wallet${
            wallet.data
              ? ` (balance ${formatINR(
                  wallet.data.balance ??
                  wallet.data.walletBalance
                )})`
              : ''
          } and buy your first units to see your portfolio here.`}
          action={
            <Link to="/properties">
              <Button variant="gold">
                Browse properties
              </Button>
            </Link>
          }
        />
      ) : (
        <>
          {/* Portfolio Charts */}
          <div className="grid gap-6 lg:grid-cols-2">

            <Card>
              <CardBody>
                <CardTitle>
                  Portfolio allocation
                </CardTitle>

                {allocation.length ? (
                  <AllocationDonut data={allocation} />
                ) : (
                  <p className="py-16 text-center text-sm text-muted">
                    Allocation data will appear here.
                  </p>
                )}
              </CardBody>
            </Card>

            <Card>
              <CardBody>
                <CardTitle>
                  Investment by property
                </CardTitle>

                {perf.length ? (
                  <PerformanceChart rows={perf} />
                ) : (
                  <p className="py-16 text-center text-sm text-muted">
                    No data yet.
                  </p>
                )}
              </CardBody>
            </Card>

          </div>

          {/* Holdings */}
          <section>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-navy">
                Holdings &amp; ownership
              </h2>

              <Link
                className="text-sm font-semibold text-navy hover:text-gold-dark"
                to="/investor/portfolio"
              >
                Full portfolio
              </Link>
            </div>

            {inv.isLoading ? (
              <Skeleton className="h-40 w-full" />
            ) : (
              <HoldingsTable rows={holdings} />
            )}
          </section>

          {/* Investment History */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-navy">
              Investment history
            </h2>

            <Card>
              <ul className="divide-y divide-line">
                {[...holdings]
                  .sort(
                    (a, b) =>
                      new Date(b.createdAt) -
                      new Date(a.createdAt)
                  )
                  .slice(0, 5)
                  .map((h) => (
                    <li
                      key={h.id}
                      className="flex items-center justify-between gap-3 px-5 py-3 text-sm"
                    >
                      <span>
                        <span className="font-medium text-navy">
                          {h.title}
                        </span>

                        <span className="block text-xs text-muted">
                          {formatDate(h.createdAt)} · {h.units} units
                        </span>
                      </span>

                      <span className="font-semibold">
                        {formatINR(h.amount)}
                      </span>
                    </li>
                  ))}
              </ul>
            </Card>
          </section>
        </>
      )}

      {/* Transactions and Notifications */}
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">

        {/* Recent Transactions */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-navy">
              Recent transactions
            </h2>

            <Link
              className="text-sm font-semibold text-navy hover:text-gold-dark"
              to="/investor/wallet"
            >
              View all
            </Link>
          </div>

          {tx.isError ? (
            <ErrorState
              error={tx.error}
              onRetry={tx.refetch}
            />
          ) : tx.isLoading ? (
            <Skeleton className="h-40 w-full" />
          ) : asList(tx.data).length ? (
            <TransactionsTable items={asList(tx.data)} />
          ) : (
            <EmptyState
              title="No transactions yet"
              message="Top-ups, investments and payouts will be listed here."
            />
          )}
        </section>

        {/* Notifications */}
        <section>
          <h2 className="mb-3 text-lg font-semibold text-navy">
            Notifications
          </h2>

          <Card>
            <ul className="divide-y divide-line">

              {asList(notes.data).length === 0 && (
                <li className="flex items-center gap-2 px-5 py-6 text-sm text-muted">
                  <Bell className="h-4 w-4" />
                  You’re all caught up.
                </li>
              )}

              {asList(notes.data)
                .slice(0, 5)
                .map((n) => (
                  <li
                    key={n._id}
                    className="px-5 py-3 text-sm"
                  >
                    <p
                      className={cn(
                        'font-medium',
                        !n.read && 'text-navy'
                      )}
                    >
                      {!n.read && (
                        <span
                          className="mr-1.5 inline-block h-2 w-2 rounded-full bg-gold"
                          aria-label="unread"
                        />
                      )}

                      {n.title}
                    </p>

                    <p className="text-xs text-muted">
                      {n.body}
                    </p>
                  </li>
                ))}

            </ul>
          </Card>
        </section>

      </div>

      {/* NEW FEATURE 1: Investment Goal Planner */}
      <section>
        <InvestmentGoalPlanner />
      </section>

      {/* NEW FEATURE 2: Property Comparison */}
      <section>
        <PropertyComparison properties={[]} />
      </section>

    </div>
  );
}
