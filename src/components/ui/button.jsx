import { forwardRef } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';

const variants = {
  primary: 'bg-navy text-white hover:bg-navy-deep',
  gold: 'bg-gold text-navy-deep hover:bg-gold-dark hover:text-white',
  emerald: 'bg-emerald text-white hover:bg-emerald-dark',
  outline: 'border border-navy/30 bg-white text-navy hover:bg-navy/5',
  outlineLight: 'border border-white/60 text-white hover:bg-white/10',
  ghost: 'text-navy hover:bg-navy/5',
  danger: 'bg-danger text-white hover:bg-red-700',
};
const sizes = { sm: 'h-9 px-3 text-sm', md: 'h-11 px-5 text-sm', lg: 'h-12 px-7 text-base' };

export const Button = forwardRef(function Button(
  { variant = 'primary', size = 'md', loading = false, className, children, disabled, ...props },
  ref
) {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50',
        variants[variant], sizes[size], className
      )}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
      {children}
    </button>
  );
});
