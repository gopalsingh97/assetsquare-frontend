import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { enquiriesApi } from '@/api/enquiries';
import { Card, CardBody, CardTitle } from '@/components/ui/card';
import { Textarea, Field } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';

const schema = z.object({ message: z.string().trim().min(10, 'Please write at least 10 characters.').max(1000, 'Keep it under 1000 characters.') });

export function EnquiryForm({ propertyId }) {
  const { user, isAuthenticated } = useAuth();
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(schema) });
  const m = useMutation({
    mutationFn: enquiriesApi.create,
    onSuccess: () => { toast.success('Enquiry sent. The broker will reply in your Enquiries page.'); reset(); },
    onError: (e) => toast.error(e.message),
  });

  return (
    <Card>
      <CardBody>
        <CardTitle className="text-lg">Ask the broker a question</CardTitle>
        {user?.role === 'INVESTOR' ? (
          <form className="mt-4 space-y-3" onSubmit={handleSubmit((v) => m.mutate({ propertyId, message: v.message }))} noValidate>
            <Field label="Your message" htmlFor="enq-msg" error={errors.message?.message}>
              <Textarea id="enq-msg" placeholder="E.g. Is the property currently tenanted?" {...register('message')} />
            </Field>
            <Button type="submit" loading={m.isPending}>Send enquiry</Button>
          </form>
        ) : (
          <p className="mt-2 text-sm text-muted">
            {isAuthenticated ? 'Only investor accounts can send enquiries.' : (<><Link className="font-semibold text-navy underline" to="/login">Log in</Link> as an investor to ask the broker a question.</>)}
          </p>
        )}
      </CardBody>
    </Card>
  );
}
