import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { Eye, EyeOff, UserRound, Briefcase } from 'lucide-react';
import AuthShell from './AuthShell';
import { homeFor } from './Login';
import { Input, Field } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { authApi } from '@/api/auth';
import { useAuth } from '@/context/AuthContext';
import { IMG } from '@/assets/images';
import { cn } from '@/utils/cn';

const schema = z.object({
  role: z.enum(['INVESTOR', 'BROKER']),
  name: z.string().trim().min(2, 'Enter your full name'),
  email: z.string().trim().email('Enter a valid email address'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
  password: z.string().min(8, 'At least 8 characters').regex(/\d/, 'Include a number').regex(/[^A-Za-z0-9]/, 'Include a symbol'),
  confirm: z.string(),
}).refine((d) => d.password === d.confirm, { path: ['confirm'], message: 'Passwords do not match' });

// Temporary signup page — Person 3 can replace it. Contract: POST /auth/register { name, email, phone, password, role }.
export default function Signup() {
  const [show, setShow] = useState(false);
  const { login } = useAuth();
  const nav = useNavigate();
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({ resolver: zodResolver(schema), defaultValues: { role: 'INVESTOR' } });
  const role = watch('role');
  const m = useMutation({
    mutationFn: ({ confirm, ...body }) => authApi.register(body),
    onSuccess: (d) => {
      const token = d?.accessToken || d?.token;
      if (token) { login(token, d.user); nav(homeFor(d.user?.role), { replace: true }); }
      else { toast.success(role === 'BROKER' ? 'Account created. An admin must approve your broker account.' : 'Account created. Please log in.'); nav('/login'); }
    },
    onError: (e) => toast.error(e.message),
  });

  return (
    <AuthShell image={IMG.signup} title="Create your account" subtitle="Start investing in property with small units.">
      <form onSubmit={handleSubmit((v) => m.mutate(v))} className="space-y-4" noValidate>
        <div role="radiogroup" aria-label="Account type" className="grid grid-cols-2 gap-3">
          {[['INVESTOR', 'Investor', UserRound], ['BROKER', 'Broker', Briefcase]].map(([v, l, Icon]) => (
            <button key={v} type="button" role="radio" aria-checked={role === v} onClick={() => setValue('role', v)}
              className={cn('flex items-center justify-center gap-2 rounded-lg border-2 py-3 text-sm font-semibold', role === v ? 'border-navy bg-navy text-white' : 'border-line text-navy hover:border-navy/40')}>
              <Icon className="h-4 w-4" aria-hidden />{l}
            </button>
          ))}
        </div>
        {role === 'BROKER' && <p className="rounded-lg bg-amber-50 p-2.5 text-xs text-amber-800">Broker accounts need admin approval before you can list properties.</p>}
        <Field label="Full name" htmlFor="name" error={errors.name?.message}><Input id="name" autoComplete="name" {...register('name')} /></Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Email" htmlFor="email" error={errors.email?.message}><Input id="email" type="email" autoComplete="email" {...register('email')} /></Field>
          <Field label="Mobile" htmlFor="phone" error={errors.phone?.message}><Input id="phone" inputMode="numeric" maxLength={10} {...register('phone')} /></Field>
        </div>
        <Field label="Password" htmlFor="password" error={errors.password?.message} hint="8+ characters with a number and a symbol">
          <div className="relative">
            <Input id="password" type={show ? 'text' : 'password'} autoComplete="new-password" className="pr-11" {...register('password')} />
            <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-3 top-3 text-muted hover:text-navy">{show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}</button>
          </div>
        </Field>
        <Field label="Confirm password" htmlFor="confirm" error={errors.confirm?.message}><Input id="confirm" type={show ? 'text' : 'password'} autoComplete="new-password" {...register('confirm')} /></Field>
        <Button type="submit" variant="gold" size="lg" className="w-full" loading={m.isPending}>Create account</Button>
      </form>
      <p className="mt-6 text-sm text-muted">Already have an account? <Link to="/login" className="font-semibold text-navy underline">Log in</Link></p>
    </AuthShell>
  );
}
