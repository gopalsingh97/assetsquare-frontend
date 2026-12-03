import { Link } from 'react-router-dom';
import { ArrowRight, Wallet, Search, PieChart, Banknote, ShieldCheck, LineChart, Layers, ReceiptText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PropertyCard, PropertyCardSkeleton } from '@/components/property/PropertyCard';
import { ErrorState, EmptyState } from '@/components/common/States';
import { useProperties, asList } from '@/hooks/queries';
import { IMG, TYPE_IMAGES } from '@/assets/images';
import { PROPERTY_TYPES, typeLabel } from '@/utils/statusConfig';

// Decorative dusk tower shown if /public/hero.jpg is not supplied. Drop a licensed photo at public/hero.jpg to override.
function TowerArt() {
  const rows = 22, cols = 7;
  const lit = (r, c) => ((r * 7 + c * 13) % 11) < 3;
  return (
    <svg className="absolute inset-y-0 right-0 h-full w-full md:w-3/5" viewBox="0 0 600 700" preserveAspectRatio="xMaxYMax slice" aria-hidden>
      <defs>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#12294a" /><stop offset="1" stopColor="#060f22" /></linearGradient>
      </defs>
      <polygon points="150,120 560,40 560,700 150,700" fill="url(#glass)" />
      <polygon points="560,40 600,70 600,700 560,700" fill="#050c1a" />
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => (
          <rect key={`${r}-${c}`} x={175 + c * 52} y={140 + r * 25 - c * 3.2} width="40" height="14" rx="1"
            fill={lit(r, c) ? '#E8A33D' : '#16315a'} opacity={lit(r, c) ? 0.85 : 0.55} />
        ))
      )}
    </svg>
  );
}

function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-navy-deep">
      <TowerArt />
      <div className="absolute inset-0 -z-0 bg-cover bg-center" style={{ backgroundImage: `url(${IMG.hero}), url(/hero.jpg)` }} aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/10" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-deep to-transparent" aria-hidden />
      <div className="container-page relative z-10 pt-24">
        <div className="max-w-2xl">
          <h1 className="font-serif text-4xl font-normal leading-[1.1] text-white sm:text-5xl lg:text-6xl">
            Own a Share of India’s Finest Real Estate
          </h1>
          <div className="my-6 h-px w-20 bg-gold" aria-hidden />
          <p className="max-w-xl text-lg leading-relaxed text-white/80">
            Discover premium real estate investment opportunities and build your property portfolio through fractional ownership.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/properties"><Button variant="gold" size="lg">Explore Properties</Button></Link>
            <a href="#how-it-works"><Button variant="outlineLight" size="lg">How It Works</Button></a>
          </div>
        </div>
      </div>
    </section>
  );
}

const steps = [
  { icon: Search, title: 'Browse live properties', text: 'Filter by city, type, price per unit and funding progress, then open any property for the full numbers.' },
  { icon: Wallet, title: 'Add money to your wallet', text: 'Top up your in-app wallet. Every rupee in and out is recorded in a ledger you can read.' },
  { icon: PieChart, title: 'Buy units', text: 'Choose how many units to buy. You instantly see your ownership percentage before you confirm.' },
  { icon: Banknote, title: 'Get paid on sale', text: 'When the property is sold, your share of the proceeds is credited to your wallet.' },
];
const why = [
  { icon: Layers, title: 'Start with a single unit', text: 'Units are small, so you can spread money across several properties.' },
  { icon: ReceiptText, title: 'Everything in a ledger', text: 'Top-ups, investments, payouts and refunds are all listed and never edited.' },
  { icon: LineChart, title: 'Numbers you can read', text: 'Funding progress, ownership, appreciation and rental yield sit on every property page.' },
  { icon: ShieldCheck, title: 'Checked by the server', text: 'Amounts, available units and your balance are always verified by our backend, not your browser.' },
];
const faqs = [
  ['What is fractional ownership?', 'A property is divided into equal units. Many investors each buy some units, and together they own the property. Your ownership is your units divided by total units.'],
  ['What is the minimum I can invest?', 'Each property shows its price per unit and minimum units. The minimum investment is shown on every property card.'],
  ['How do I get my money back?', 'When a property is sold, the sale amount (after the platform fee) is shared by ownership and credited to your wallet. You can then request a withdrawal.'],
  ['Can a property be cancelled?', 'Yes. If a live property is cancelled, every investor is refunded in full to their wallet.'],
  ['Is this a real investment platform?', 'No. This is an academic project. No real money or securities are involved.'],
];

export default function Landing() {
  const { data, isLoading, isError, error, refetch } = useProperties({ status: 'LIVE', limit: 3, sort: '-createdAt' });
  const featured = asList(data);

  return (
    <>
      <Hero />

      <section id="about" className="bg-white py-20">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="section-title">Real estate, divided into units anyone can own</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Buying a whole flat or office can cost crores. Assetsquare splits a property into small units. You buy the units you can afford, track your share in one dashboard, and are paid in proportion to what you own when the property sells.
            </p>
            <p className="mt-3 leading-relaxed text-muted">For example, owning 20 of 1,000 units means you own 2% of the property and receive 2% of the sale proceeds after fees.</p>
            <Link to="/properties" className="mt-6 inline-flex items-center gap-2 font-semibold text-navy hover:text-gold-dark">See available properties <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="relative pb-0 md:pb-10 md:pl-8">
            <img src={IMG.about} alt="Modern residential building" loading="lazy" className="h-72 w-full rounded-card object-cover sm:h-96" onError={(e) => (e.currentTarget.style.display = 'none')} />
            <div className="mt-4 rounded-card bg-navy p-6 text-white shadow-xl md:absolute md:-bottom-0 md:left-0 md:mt-0 md:w-80">
            <p className="text-sm text-white/70">Example: ₹1 Cr property · 1,000 units</p>
            <dl className="mt-5 space-y-4">
              {[['You buy', '20 units · ₹2,00,000'], ['You own', '2% of the property'], ['Sold for ₹1.4 Cr, 2% fee', 'You receive ₹2,74,400']].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 border-b border-white/15 pb-3"><dt className="text-white/70">{k}</dt><dd className="text-right text-lg font-semibold text-gold">{v}</dd></div>
              ))}
            </dl>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="bg-canvas py-20">
        <div className="container-page">
          <h2 className="section-title text-center">How fractional investing works</h2>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="rounded-card border border-line bg-white p-6 shadow-card">
                <div className="mb-4 flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-navy text-sm font-bold text-white">{i + 1}</span><Icon className="h-5 w-5 text-gold-dark" aria-hidden /></div>
                <h3 className="font-semibold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="featured" className="bg-white py-20">
        <div className="container-page">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="section-title">Featured properties</h2>
            <Link to="/properties" className="inline-flex items-center gap-2 font-semibold text-navy hover:text-gold-dark">View all <ArrowRight className="h-4 w-4" /></Link>
          </div>
          {isLoading ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{[0, 1, 2].map((i) => <PropertyCardSkeleton key={i} />)}</div>
          ) : isError ? (
            <ErrorState error={error} onRetry={refetch} />
          ) : featured.length === 0 ? (
            <EmptyState title="No live properties yet" message="New listings appear here as soon as they are approved." />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{featured.map((p) => <PropertyCard key={p._id} property={p} />)}</div>
          )}
        </div>
      </section>

      <section id="types" className="bg-canvas py-20">
        <div className="container-page">
          <h2 className="section-title">Explore by property type</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PROPERTY_TYPES.map((t) => (
              <Link key={t} to={`/properties?type=${t}`} className="group relative block h-64 overflow-hidden rounded-card bg-navy">
                <img src={TYPE_IMAGES[t]} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" onError={(e) => (e.currentTarget.style.display = 'none')} />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/20 to-transparent" />
                <span className="absolute bottom-4 left-4 text-lg font-semibold text-white">{typeLabel(t)}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="why-us" className="bg-navy py-20 text-white">
        <div className="container-page">
          <h2 className="text-center text-2xl font-bold !text-white sm:text-3xl">Why invest with Assetsquare</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {why.map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon className="h-7 w-7 text-gold" aria-hidden />
                <h3 className="mt-4 font-semibold !text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="bg-white py-20">
        <div className="container-page">
          <h2 className="section-title text-center">From listing to payout</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-muted">Every property moves through the same stages, and its current stage is always visible on the card.</p>
          <ol className="mt-10 flex flex-col gap-3 md:flex-row md:items-stretch">
            {[['Live', 'Open for investment'], ['Funded', 'All units are sold'], ['Holding', 'Property acquired and held'], ['Sold', 'Proceeds paid to investors']].map(([t, d], i) => (
              <li key={t} className="flex-1 rounded-card border border-line bg-canvas p-5">
                <p className="font-semibold text-navy">{i + 1}. {t}</p><p className="mt-1 text-sm text-muted">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="faq" className="bg-canvas py-20">
        <div className="container-page max-w-3xl">
          <h2 className="section-title text-center">Frequently asked questions</h2>
          <div className="mt-10 space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="group rounded-card border border-line bg-white p-5 shadow-card open:border-gold">
                <summary className="cursor-pointer list-none font-semibold text-navy marker:hidden">{q}</summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-deep py-24 text-center">
        <img src={IMG.cta} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-30" onError={(e) => (e.currentTarget.style.display = 'none')} />
        <div className="container-page relative">
          <h2 className="font-serif text-3xl text-white">Small units. Real ownership.</h2>
          <p className="mx-auto mt-3 max-w-md text-white/70">Create a free account, add money to your wallet and make your first investment.</p>
          <Link to="/signup"><Button variant="gold" size="lg" className="mt-7">Create account</Button></Link>
        </div>
      </section>
    </>
  );
}
