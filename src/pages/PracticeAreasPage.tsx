import { useEffect, useState } from 'react';
import { FIRM_INFO, PRACTICE_AREAS } from '../data/chambersData';
import { PageBanner } from '../components/PageBanner';
import { PlaceholderBlock } from '../components/PlaceholderBlock';
import { PracticeIcon } from '../components/PracticeIcon';

export function PracticeAreasPage() {
  const [activeSlug, setActiveSlug] = useState(() => window.location.hash.slice(1) || PRACTICE_AREAS[0].slug);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSlug(entry.target.id);
          }
        }
      },
      { rootMargin: '-20% 0px -65% 0px' },
    );

    PRACTICE_AREAS.forEach((area) => {
      const el = document.getElementById(area.slug);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-paper">
      <PageBanner
        eyebrow={FIRM_INFO.locationLabel}
        title="Practice Areas"
        subtitle="Factual index of the areas of law in which KEN Advocates represents clients before courts, statutory tribunals, regulatory authorities, and arbitral forums."
      />

      {/* Document-Inspired Statute / Memorandum Layout */}
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky Index on Desktop */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[104px]">
            <div className="bg-white border border-line rounded-[2px] p-5">
              <p className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-navy pb-3 border-b border-line">
                Index of Practice Areas
              </p>
              <nav aria-label="Practice areas index" className="mt-1 divide-y divide-line/70">
                {PRACTICE_AREAS.map((area) => {
                  const isCurrent = activeSlug === area.slug;
                  return (
                    <a
                      key={area.slug}
                      href={`#${area.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveSlug(area.slug);
                        window.history.replaceState(null, '', `/practice-areas#${area.slug}`);
                        document.getElementById(area.slug)?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className={`focus-ring-light flex items-start gap-3 py-3 font-sans text-[13.5px] leading-[1.45] transition-colors ${
                        isCurrent
                          ? 'text-navy font-semibold'
                          : 'text-ink hover:text-navy'
                      }`}
                    >
                      <span className="font-display text-[14px] text-bronze tabular-nums shrink-0 mt-0.5">
                        {area.number}
                      </span>
                      <span className="flex-1">{area.pageTitle}</span>
                    </a>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Nine Numbered Sections */}
          <div className="lg:col-span-8 space-y-10">
            {PRACTICE_AREAS.map((area) => (
              <section
                key={area.slug}
                id={area.slug}
                className="scroll-mt-28 bg-white border border-line rounded-[2px] p-6 sm:p-9"
              >
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <span className="font-display text-[34px] sm:text-[40px] font-medium leading-none text-bronze tabular-nums">
                    {area.number}
                  </span>
                  <PracticeIcon iconKey={area.iconKey} className="h-5 w-5 text-navy" />
                </div>

                <h2 className="mt-5 font-display text-[28px] sm:text-[32px] font-medium leading-[1.2] text-navy">
                  {area.pageTitle}
                </h2>

                <PlaceholderBlock
                  className="mt-5"
                  text={area.descriptionPlaceholder}
                />

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-line">
                  <div>
                    <h3 className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-navy">
                      Statutory Framework
                    </h3>
                    <PlaceholderBlock
                      compact
                      className="mt-2.5"
                      text={area.statutoryFrameworkPlaceholder}
                    />
                  </div>
                  <div>
                    <h3 className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-navy">
                      Forums
                    </h3>
                    <PlaceholderBlock
                      compact
                      className="mt-2.5"
                      text={area.forumsPlaceholder}
                    />
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
