import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { ShieldCheck } from 'lucide-react';
import { kycApi } from '@/api/kyc';
import { Card, CardBody, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/input';
import { StatusBadge } from '@/components/common/StatusBadge';
import { useAuth } from '@/context/AuthContext';
import { KYC_STATUS } from '@/utils/statusConfig';

const ok = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
const MAX = 5 * 1024 * 1024;

export default function Kyc() {
  const { user } = useAuth();
  const [files, setFiles] = useState({ idDocument: null, selfie: null });
  const [errs, setErrs] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const status = submitted ? 'PENDING' : user?.kyc?.status || 'NOT_SUBMITTED';

  const m = useMutation({
    mutationFn: () => { const fd = new FormData(); fd.append('idDocument', files.idDocument); fd.append('selfie', files.selfie); return kycApi.upload(fd); },
    onSuccess: () => { setSubmitted(true); toast.success('KYC submitted for review'); },
    onError: (e) => toast.error(e.message),
  });

  const pick = (k) => (e) => {
    const f = e.target.files?.[0];
    if (f && !ok.includes(f.type)) setErrs((x) => ({ ...x, [k]: 'Use a JPG, PNG, WEBP or PDF file.' }));
    else if (f && f.size > MAX) setErrs((x) => ({ ...x, [k]: 'File must be under 5 MB.' }));
    else { setErrs((x) => ({ ...x, [k]: null })); setFiles((x) => ({ ...x, [k]: f || null })); }
  };
  const can = files.idDocument && files.selfie && !errs.idDocument && !errs.selfie && status !== 'PENDING' && status !== 'APPROVED';

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <h1 className="text-2xl font-bold text-navy">KYC verification</h1>
      <Card><CardBody className="space-y-5">
        <div className="flex items-center justify-between"><CardTitle className="flex items-center gap-2 text-lg"><ShieldCheck className="h-5 w-5 text-gold-dark" />Status</CardTitle><StatusBadge status={status} map={KYC_STATUS} /></div>
        {status === 'REJECTED' && user?.kyc?.reason && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-danger">Reason: {user.kyc.reason}. Upload new documents to try again.</p>}
        {status === 'APPROVED' && <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">You’re verified and can invest.</p>}
        {status === 'PENDING' && <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">Your documents are being reviewed. You can invest once they’re approved.</p>}
        <p className="rounded-lg bg-canvas p-3 text-xs text-muted">Academic project: upload any dummy image or PDF. Never upload real ID documents.</p>
        {status !== 'APPROVED' && status !== 'PENDING' && (
          <div className="space-y-4">
            <Field label="ID document (dummy)" htmlFor="kyc-id" error={errs.idDocument}><input id="kyc-id" type="file" accept=".jpg,.jpeg,.png,.webp,.pdf" onChange={pick('idDocument')} className="block w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-navy file:px-4 file:py-2 file:text-white" /></Field>
            <Field label="Selfie (dummy)" htmlFor="kyc-selfie" error={errs.selfie}><input id="kyc-selfie" type="file" accept=".jpg,.jpeg,.png,.webp" onChange={pick('selfie')} className="block w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-navy file:px-4 file:py-2 file:text-white" /></Field>
            <Button variant="gold" className="w-full" disabled={!can} loading={m.isPending} onClick={() => m.mutate()}>Submit for review</Button>
          </div>
        )}
      </CardBody></Card>
    </div>
  );
}
