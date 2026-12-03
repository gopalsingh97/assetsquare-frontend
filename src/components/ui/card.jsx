import { cn } from '@/utils/cn';
export const Card = ({ className, ...p }) => (
  <div className={cn('rounded-card border border-line bg-white shadow-card', className)} {...p} />
);
export const CardHeader = ({ className, ...p }) => <div className={cn('px-5 pt-5', className)} {...p} />;
export const CardTitle = ({ className, ...p }) => <h3 className={cn('text-base font-semibold text-navy', className)} {...p} />;
export const CardBody = ({ className, ...p }) => <div className={cn('p-5', className)} {...p} />;
