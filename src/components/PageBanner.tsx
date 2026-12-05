import type { ReactNode } from 'react';

interface PageBannerProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

export function PageBanner({ eyebrow, title, subtitle, children }: PageBannerProps) {
  return (
    <div className="bg-[#101D32] text-[#F7F5EF] border-b border-[#B69A62]/35">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-12 sm:py-16">
        <div className="flex items-center gap-3">
          <span className="h-px w-7 bg-[#B69A62]" aria-hidden="true" />
          <p className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-[#C7AD7A]">
            {eyebrow}
          </p>
        </div>
        <h1 className="mt-5 font-serif text-[38px] sm:text-[48px] font-medium leading-[1.1] text-[#F7F5EF] text-balance">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 font-sans text-[16px] leading-[1.68] text-[#F7F5EF]/85 max-w-[65ch]">
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </div>
  );
}
