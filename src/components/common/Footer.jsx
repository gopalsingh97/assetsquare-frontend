import { Link } from 'react-router-dom';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white/75">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-2 font-serif text-lg text-gold">Small units. Real ownership.</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed">
            Own a share of premium property with small units, track every rupee in your wallet ledger, and receive your
            share when a property is sold.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold text-white">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-gold" to="/properties">Properties</Link></li>
            <li><a className="hover:text-gold" href="/#how-it-works">How it works</a></li>
            <li><a className="hover:text-gold" href="/#faq">FAQ</a></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold text-white">Account</h4>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-gold" to="/login">Log in</Link></li>
            <li><Link className="hover:text-gold" to="/signup">Create account</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-page py-5 text-xs">
          This is an academic project. No real money or securities are involved.
        </p>
      </div>
    </footer>
  );
}
