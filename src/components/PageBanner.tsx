import type { ReactNode } from 'react';
import { BRAND_SEAL } from './Wordmark';

interface PageBannerProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

export function PageBanner({ eyebrow, title, subtitle, children }: PageBannerProps) {
  return (
    <div className="brand-backdrop relative isolate overflow-hidden border-b border-bronze/50 bg-navy text-white">
      <img src={BRAND_SEAL} alt="" width={429} height={428} className="pointer-events-none absolute -z-10 right-0 top-1/2 w-[26rem] translate-x-1/3 -translate-y-1/2 opacity-10 sm:right-[8%] lg:translate-x-0" />
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-12 sm:py-18">
        <div className="flex items-center gap-3">
          <span className="brand-rule h-px w-7 shrink-0" aria-hidden="true" />
          <p className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-gold">
            {eyebrow}
          </p>
        </div>
        <h1 className="mt-5 text-[clamp(2.45rem,6vw,4.25rem)] font-black leading-[1.05] tracking-[-0.045em] text-balance">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 font-sans text-[16px] leading-[1.68] text-paper/85 max-w-[65ch]">
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </div>
  );
}
