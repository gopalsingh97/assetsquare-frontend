import { Logo } from '@/components/common/Logo';

export default function AuthShell({ image, title, subtitle, children }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden bg-navy-deep lg:block">
        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" onError={(e) => (e.currentTarget.style.display = 'none')} />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/60 to-navy-deep/30" />
        <div className="relative flex h-full flex-col justify-between p-10">
          <Logo />
          <div>
            <p className="font-serif text-4xl leading-tight text-white">Own a share of India’s finest real estate.</p>
            <p className="mt-3 text-white/75">Small units. Real ownership.</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-center bg-white px-6 py-12 sm:px-12">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 lg:hidden"><Logo dark /></div>
          <h1 className="text-3xl font-bold text-navy">{title}</h1>
          <p className="mt-2 text-muted">{subtitle}</p>
          <div className="mt-8">{children}</div>
          <p className="mt-10 text-xs text-muted">This is an academic project. No real money or securities are involved.</p>
        </div>
      </div>
    </div>
  );
}
