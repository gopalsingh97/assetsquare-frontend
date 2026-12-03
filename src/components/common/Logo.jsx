import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';
// Original placeholder brand. Rename/replace freely.
export const Logo = ({ className, dark = false }) => (
  <Link to="/" className={cn('flex items-center gap-2 font-serif text-2xl font-semibold', dark ? 'text-navy' : 'text-white', className)}>
    <span className="grid h-8 w-8 place-items-center rounded-md bg-gold text-sm font-bold text-navy-deep" aria-hidden>A</span>
    Assetsquare
  </Link>
);
