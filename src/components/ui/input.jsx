import { forwardRef } from 'react';
import { cn } from '@/utils/cn';
const base =
  'h-11 w-full rounded-lg border border-line bg-white px-3 text-sm text-ink placeholder:text-muted focus-visible:border-navy disabled:bg-gray-50';

export const Input = forwardRef(function Input({ className, ...p }, ref) {
  return <input ref={ref} className={cn(base, className)} {...p} />;
});
export const Select = forwardRef(function Select({ className, children, ...p }, ref) {
  return <select ref={ref} className={cn(base, 'pr-8', className)} {...p}>{children}</select>;
});
export const Textarea = forwardRef(function Textarea({ className, ...p }, ref) {
  return <textarea ref={ref} className={cn(base, 'h-auto min-h-[96px] py-2', className)} {...p} />;
});
export const Field = ({ label, error, hint, htmlFor, children }) => (
  <div>
    {label && <label htmlFor={htmlFor} className="label">{label}</label>}
    {children}
    {hint && !error && <p className="mt-1 text-xs text-muted">{hint}</p>}
    {error && <p role="alert" className="mt-1 text-xs font-medium text-danger">{error}</p>}
  </div>
);
