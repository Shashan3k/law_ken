import { useEffect, useState } from 'react';
import { FIRM_INFO, PRACTICE_AREAS } from '../data/chambersData';
import { PageBanner } from '../components/PageBanner';
import { PlaceholderBlock } from '../components/PlaceholderBlock';
import { PracticeIcon } from '../components/PracticeIcon';

export function PracticeAreasPage() {
  const [activeSlug, setActiveSlug] = useState(PRACTICE_AREAS[0].slug);

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      setActiveSlug(hash);
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  }, []);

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
    <div className="bg-[#F7F5EF]">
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
            <div className="bg-[#FFFFFF] border border-[#E5E0D5] rounded-[2px] p-5">
              <p className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-[#101D32] pb-3 border-b border-[#E5E0D5]">
                Index of Practice Areas
              </p>
              <nav aria-label="Practice areas index" className="mt-1 divide-y divide-[#E5E0D5]/70">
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
                          ? 'text-[#101D32] font-semibold'
                          : 'text-[#343B46] hover:text-[#101D32]'
                      }`}
                    >
                      <span className="font-serif text-[14px] text-[#B69A62] tabular-nums shrink-0 mt-0.5">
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
                className="scroll-mt-28 bg-[#FFFFFF] border border-[#E5E0D5] rounded-[2px] p-6 sm:p-9"
              >
                <div className="flex items-center justify-between border-b border-[#E5E0D5] pb-4">
                  <span className="font-serif text-[34px] sm:text-[40px] font-medium leading-none text-[#B69A62] tabular-nums">
                    {area.number}
                  </span>
                  <PracticeIcon iconKey={area.iconKey} className="h-5 w-5 text-[#101D32]" />
                </div>

                <h2 className="mt-5 font-serif text-[28px] sm:text-[32px] font-medium leading-[1.2] text-[#101D32]">
                  {area.pageTitle}
                </h2>

                <PlaceholderBlock
                  className="mt-5"
                  text={area.descriptionPlaceholder}
                />

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-[#E5E0D5]">
                  <div>
                    <h3 className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-[#101D32]">
                      Statutory Framework
                    </h3>
                    <PlaceholderBlock
                      compact
                      className="mt-2.5"
                      text={area.statutoryFrameworkPlaceholder}
                    />
                  </div>
                  <div>
                    <h3 className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-[#101D32]">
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
