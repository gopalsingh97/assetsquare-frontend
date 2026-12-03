import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const Box = ({ title, children }) => (
  <div className="container-page grid min-h-[60vh] place-items-center py-20 text-center">
    <div className="max-w-md"><h1 className="text-2xl font-bold text-navy">{title}</h1><div className="mt-3 text-muted">{children}</div><Link to="/"><Button className="mt-6">Back to home</Button></Link></div>
  </div>
);
export const Forbidden = () => <Box title="You don’t have access">Your account role can’t open this page.</Box>;
export const NotFound = () => <Box title="Page not found">The page you’re looking for doesn’t exist.</Box>;
