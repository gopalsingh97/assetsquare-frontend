import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PropertyImage } from './PropertyImage';
import { cn } from '@/utils/cn';

export function Gallery({ images = [], title, type }) {
  const [i, setI] = useState(0);
  const list = images.length ? images : [{}];
  const go = (d) => setI((x) => (x + d + list.length) % list.length);
  return (
    <div>
      <div className="relative overflow-hidden rounded-card">
        <PropertyImage src={list[i].url} type={type} alt={`${title} — photo ${i + 1}`} className="h-64 w-full sm:h-[26rem]" />
        {list.length > 1 && (
          <>
            <button onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow hover:bg-white"><ChevronLeft className="h-5 w-5" /></button>
            <button onClick={() => go(1)} aria-label="Next photo" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow hover:bg-white"><ChevronRight className="h-5 w-5" /></button>
            <span className="absolute bottom-3 right-3 rounded-md bg-navy-deep/80 px-2 py-1 text-xs text-white">{i + 1} / {list.length}</span>
          </>
        )}
      </div>
      {list.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {list.map((img, idx) => (
            <button key={idx} onClick={() => setI(idx)} aria-label={`Show photo ${idx + 1}`} className={cn('shrink-0 overflow-hidden rounded-lg border-2', idx === i ? 'border-gold' : 'border-transparent opacity-70 hover:opacity-100')}>
              <PropertyImage src={img.url} type={type} alt="" className="h-16 w-24" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
