import { useEffect, useState } from 'react';
import { ARCHITECTURAL_IMAGES, FIRM_INFO } from '../data/chambersData';
import { ArchitecturalFrame } from '../components/ArchitecturalFrame';
import { PageBanner } from '../components/PageBanner';
import { PlaceholderBlock } from '../components/PlaceholderBlock';

const ABOUT_SECTIONS = [
  { id: 'firm-overview', label: 'Firm Overview' },
  { id: 'nature-of-practice', label: 'Nature of Practice' },
  { id: 'jurisdiction-and-forums', label: 'Jurisdiction and Forums' },
  { id: 'areas-of-work', label: 'Areas of Work' },
  { id: 'chambers-location', label: 'Chambers Location' },
];

export function AboutPage() {
  const [activeId, setActiveId] = useState(ABOUT_SECTIONS[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-20% 0px -65% 0px' },
    );

    ABOUT_SECTIONS.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-[#F7F5EF]">
      <PageBanner
        eyebrow={FIRM_INFO.locationLabel}
        title="About KEN Advocates"
        subtitle={FIRM_INFO.descriptor}
      />

      {/* Editorial Long-Read Layout */}
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky Left Sub-Navigation */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[104px]">
            <nav aria-label="About page sections" className="border-t border-[#E5E0D5]">
              {ABOUT_SECTIONS.map((sec, idx) => {
                const isCurrent = activeId === sec.id;
                return (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveId(sec.id);
                      document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`focus-ring-light flex items-center justify-between py-3.5 border-b border-[#E5E0D5] font-sans text-[14px] transition-colors ${
                      isCurrent
                        ? 'text-[#101D32] font-semibold'
                        : 'text-[#343B46] hover:text-[#101D32]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-serif text-[14px] text-[#B69A62] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{sec.label}</span>
                    </span>
                    {isCurrent && (
                      <span className="h-px w-5 bg-[#B69A62]" aria-hidden="true" />
                    )}
                  </a>
                );
              })}
            </nav>
          </aside>

          {/* Right Reading Column */}
          <div className="lg:col-span-8 space-y-14 max-w-[720px]">
            <section id="firm-overview" className="scroll-mt-28">
              <h2 className="font-serif text-[28px] sm:text-[32px] font-medium text-[#101D32]">
                Firm Overview
              </h2>
              <div className="mt-3 h-px w-10 bg-[#B69A62]" aria-hidden="true" />
              <p className="mt-5 font-sans text-[16px] leading-[1.72] text-[#343B46]">
                {FIRM_INFO.aboutSummaryText}
              </p>
              <PlaceholderBlock
                className="mt-6"
                text="[Extended firm overview – partnership constitution and chambers structure to be supplied by the firm without promotional claims or unverified historical dates.]"
              />
            </section>

            <div className="border-t border-[#E5E0D5]" />

            <section id="nature-of-practice" className="scroll-mt-28">
              <h2 className="font-serif text-[28px] sm:text-[32px] font-medium text-[#101D32]">
                Nature of Practice
              </h2>
              <div className="mt-3 h-px w-10 bg-[#B69A62]" aria-hidden="true" />
              <p className="mt-5 font-sans text-[16px] leading-[1.72] text-[#343B46]">
                {FIRM_INFO.heroSupportingText}
              </p>
              <PlaceholderBlock
                className="mt-6"
                text="[Nature of practice – factual summary of litigation, tribunal representation, and corporate advisory work to be supplied by the firm.]"
              />
            </section>

            <ArchitecturalFrame
              src={ARCHITECTURAL_IMAGES.courthouseColonnade.src}
              alt={ARCHITECTURAL_IMAGES.courthouseColonnade.alt}
              caption={ARCHITECTURAL_IMAGES.courthouseColonnade.caption}
              aspectClass="aspect-[16/9]"
            />

            <section id="jurisdiction-and-forums" className="scroll-mt-28">
              <h2 className="font-serif text-[28px] sm:text-[32px] font-medium text-[#101D32]">
                Jurisdiction and Forums
              </h2>
              <div className="mt-3 h-px w-10 bg-[#B69A62]" aria-hidden="true" />
              <PlaceholderBlock
                className="mt-5"
                text="[Jurisdiction and forums – verified roll of courts, tribunals, and arbitral forums across Tamil Nadu and India before which the partners and associates enter appearances, to be supplied by the firm.]"
              />
            </section>

            <div className="border-t border-[#E5E0D5]" />

            <section id="areas-of-work" className="scroll-mt-28">
              <h2 className="font-serif text-[28px] sm:text-[32px] font-medium text-[#101D32]">
                Areas of Work
              </h2>
              <div className="mt-3 h-px w-10 bg-[#B69A62]" aria-hidden="true" />
              <PlaceholderBlock
                className="mt-5"
                text="[Areas of work – editorial overview linking the firm’s nine practice areas to civil, commercial, insolvency, arbitration, regulatory, and domestic forums, to be supplied by the firm.]"
              />
            </section>

            <div className="border-t border-[#E5E0D5]" />

            <section id="chambers-location" className="scroll-mt-28">
              <h2 className="font-serif text-[28px] sm:text-[32px] font-medium text-[#101D32]">
                Chambers Location
              </h2>
              <div className="mt-3 h-px w-10 bg-[#B69A62]" aria-hidden="true" />
              <p className="mt-5 font-sans text-[16px] leading-[1.72] text-[#343B46]">
                The firm’s chambers are situated in George Town, Chennai, in close proximity to the High Court of Judicature at Madras and principal commercial courts:
              </p>
              <p className="mt-3 font-sans text-[15px] font-medium text-[#101D32]">
                {FIRM_INFO.address}
              </p>
              <ArchitecturalFrame
                className="mt-6"
                src={ARCHITECTURAL_IMAGES.stoneArches.src}
                alt={ARCHITECTURAL_IMAGES.stoneArches.alt}
                caption={ARCHITECTURAL_IMAGES.stoneArches.caption}
                aspectClass="aspect-[4/3]"
              />
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
