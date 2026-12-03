import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/utils/cn';

const links = [
  { to: '/properties', label: 'Properties' },
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/#why-us', label: 'Why Assetsquare' },
  { href: '/#faq', label: 'FAQ' },
];

export function Navbar({ overlay = false }) {
  const [open, setOpen] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const dash = user?.role === 'INVESTOR' ? '/investor' : user?.role === 'BROKER' ? '/broker' : user?.role === 'ADMIN' ? '/admin' : '/login';

  const linkCls = ({ isActive }) =>
    cn('text-sm font-medium text-white/85 transition-colors hover:text-white', isActive && 'text-gold');

  return (
    <header className={cn('z-30 w-full', overlay ? 'absolute left-0 top-0' : 'sticky top-0 bg-navy-deep shadow-md')}>
      <div className="container-page flex h-20 items-center justify-between">
        <div className="flex items-center gap-10">
          <Logo />
          <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
            {links.map((l) =>
              l.to ? <NavLink key={l.label} to={l.to} className={linkCls}>{l.label}</NavLink>
                   : <a key={l.label} href={l.href} className="text-sm font-medium text-white/85 hover:text-white">{l.label}</a>
            )}
          </nav>
        </div>
        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <Link to={dash}><Button variant="gold" size="sm">My dashboard</Button></Link>
          ) : (
            <>
              <Link to="/login" className="text-sm font-semibold text-white hover:text-gold">Log in</Link>
              <Link to="/signup"><Button variant="gold" size="sm">Sign up</Button></Link>
            </>
          )}
        </div>
        <button className="rounded-md p-2 text-white md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t border-white/10 bg-navy-deep px-4 pb-5 md:hidden">
          <nav className="flex flex-col gap-1 py-3" aria-label="Mobile">
            {links.map((l) =>
              l.to ? <Link key={l.label} to={l.to} onClick={() => setOpen(false)} className="rounded-md px-2 py-2.5 text-white">{l.label}</Link>
                   : <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="rounded-md px-2 py-2.5 text-white">{l.label}</a>
            )}
          </nav>
          <div className="flex gap-3">
            {isAuthenticated ? (
              <Link to={dash} className="flex-1"><Button variant="gold" className="w-full">My dashboard</Button></Link>
            ) : (
              <>
                <Link to="/login" className="flex-1"><Button variant="outlineLight" className="w-full">Log in</Button></Link>
                <Link to="/signup" className="flex-1"><Button variant="gold" className="w-full">Sign up</Button></Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
