import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { Eye, EyeOff } from 'lucide-react';
import AuthShell from './AuthShell';
import { Input, Field } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { authApi } from '@/api/auth';
import { useAuth } from '@/context/AuthContext';
import { IMG } from '@/assets/images';

const schema = z.object({ email: z.string().trim().email('Enter a valid email address'), password: z.string().min(1, 'Enter your password') });
export const homeFor = (role) => (role === 'ADMIN' ? '/admin' : role === 'BROKER' ? '/broker' : '/investor');

// Temporary login page — Person 3 can replace it. Contract assumed: POST /auth/login -> { accessToken|token, user }.
export default function Login() {
  const [show, setShow] = useState(false);
  const { login } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });
  const m = useMutation({
    mutationFn: authApi.login,
    onSuccess: (d) => {
      login(d.accessToken || d.token, d.user);
      toast.success(`Welcome back, ${d.user?.name?.split(' ')[0] || ''}`);
      nav(loc.state?.from || homeFor(d.user?.role), { replace: true });
    },
    onError: (e) => toast.error(e.message),
  });

  return (
    <AuthShell image={IMG.login} title="Log in" subtitle="Access your portfolio, wallet and live properties.">
      <form onSubmit={handleSubmit((v) => m.mutate(v))} className="space-y-5" noValidate>
        <Field label="Email" htmlFor="email" error={errors.email?.message}><Input id="email" type="email" autoComplete="email" placeholder="you@example.com" {...register('email')} /></Field>
        <Field label="Password" htmlFor="password" error={errors.password?.message}>
          <div className="relative">
            <Input id="password" type={show ? 'text' : 'password'} autoComplete="current-password" className="pr-11" {...register('password')} />
            <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-3 top-3 text-muted hover:text-navy">{show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}</button>
          </div>
        </Field>
        <Button type="submit" variant="gold" size="lg" className="w-full" loading={m.isPending}>Log in</Button>
      </form>
      <p className="mt-6 text-sm text-muted">New to Assetsquare? <Link to="/signup" className="font-semibold text-navy underline">Create an account</Link></p>
    </AuthShell>
  );
}
