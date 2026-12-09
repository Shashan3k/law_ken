import { useState } from 'react';
import { Landmark } from 'lucide-react';

interface ArchitecturalFrameProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
  imageClassName?: string;
  tone?: 'light' | 'dark';
}

export function ArchitecturalFrame({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[3/4]',
  className = '',
  imageClassName = '',
  tone = 'light',
}: ArchitecturalFrameProps) {
  const [hasError, setHasError] = useState(false);

  const frameBorder = tone === 'dark' ? 'border-bronze/45' : 'border-line';
  const captionColor = tone === 'dark' ? 'text-gold' : 'text-ink';

  return (
    <figure className={`m-0 ${className}`}>
      <div
        className={`relative overflow-hidden border ${frameBorder} bg-navy-deep ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover grayscale-[18%] contrast-[1.04] ${imageClassName}`}
          />
        ) : (
          <div
            className="flex h-full w-full flex-col items-center justify-center bg-navy-deep px-6 text-center text-paper"
            role="img"
            aria-label={alt}
          >
            <Landmark className="h-7 w-7 text-bronze mb-3" strokeWidth={1.25} />
            <span className="font-sans text-[11px] tracking-[0.16em] uppercase text-gold">
              Licensed architectural photograph – to be supplied
            </span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className={`mt-3 font-sans text-[12px] tracking-[0.05em] ${captionColor}`}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
