import { useState } from 'react';
import { Building2 } from 'lucide-react';
import { cn } from '@/utils/cn';
import { TYPE_IMAGES } from '@/assets/images';

// Shows the API image; if missing/broken falls back to a stock photo for the property type, then to a navy block.
export function PropertyImage({ src, alt, className, type }) {
  const [bad, setBad] = useState({});
  const candidates = [src, TYPE_IMAGES[type] || TYPE_IMAGES.COMMERCIAL].filter(Boolean);
  const url = candidates.find((c) => !bad[c]);
  if (!url) {
    return (
      <div className={cn('grid place-items-center bg-gradient-to-br from-navy to-navy-deep text-white/40', className)} role="img" aria-label={alt}>
        <Building2 className="h-10 w-10" />
      </div>
    );
  }
  return <img src={url} alt={alt} loading="lazy" onError={() => setBad((b) => ({ ...b, [url]: true }))} className={cn('object-cover', className)} />;
}
