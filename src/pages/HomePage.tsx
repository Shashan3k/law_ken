import { ArrowDown, ArrowRight } from 'lucide-react';
import {
  ARCHITECTURAL_IMAGES,
  FIRM_INFO,
  FORUMS_ROLL,
  HERO_FORUMS,
  INSIGHTS_ARTICLES,
  PARTNERS,
  PRACTICE_AREAS,
} from '../data/chambersData';
import { ArchitecturalFrame } from '../components/ArchitecturalFrame';
import { PracticeIcon } from '../components/PracticeIcon';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [leadArticle, ...secondaryArticles] = INSIGHTS_ARTICLES;

  return (
    <div>
      {/* HERO: Full-Width Primary Navy Institutional Edition */}
      <section className="bg-[#101D32] text-[#F7F5EF] border-b border-[#B69A62]/40">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#B69A62]" aria-hidden="true" />
                  <p className="font-sans text-[11px] sm:text-[12px] font-medium tracking-[0.18em] uppercase text-[#C7AD7A]">
                    {FIRM_INFO.locationLabel}
                  </p>
                </div>

                <h1 className="mt-6 font-serif text-[44px] sm:text-[56px] lg:text-[64px] font-semibold tracking-[0.05em] leading-[1.04] text-[#F7F5EF] text-balance">
                  {FIRM_INFO.name}
                </h1>

                <p className="mt-3 font-serif text-[21px] sm:text-[24px] font-medium text-[#C7AD7A]">
                  {FIRM_INFO.descriptor}
                </p>

                <p className="mt-6 font-sans text-[16px] sm:text-[17px] leading-[1.72] text-[#F7F5EF]/90 max-w-[60ch]">
                  {FIRM_INFO.heroSupportingText}
                </p>

                {/* Chambers Address & Primary Forums Ledger */}
                <div className="mt-9 pt-7 border-t border-[#B69A62]/30 grid grid-cols-1 sm:grid-cols-12 gap-8">
                  <div className="sm:col-span-5">
                    <h2 className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-[#C7AD7A]">
                      Chambers Address
                    </h2>
                    <p className="mt-2.5 font-sans text-[14.5px] leading-[1.65] text-[#F7F5EF]/85">
                      {FIRM_INFO.address}
                    </p>
                  </div>

                  <div className="sm:col-span-7">
                    <h2 className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-[#C7AD7A]">
                      Primary Forums
                    </h2>
                    <ol className="mt-2.5 space-y-2">
                      {HERO_FORUMS.map((forum, index) => (
                        <li
                          key={forum}
                          className="flex items-baseline gap-3 font-sans text-[13.5px] leading-[1.5] text-[#F7F5EF]/85"
                        >
                          <span className="font-serif text-[14px] text-[#C7AD7A] tabular-nums shrink-0">
                            0{index + 1}
                          </span>
                          <span>{forum}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>

              <div className="mt-9 pt-4">
                <a
                  href="#about-section"
                  className="focus-ring-dark inline-flex items-center gap-2 font-sans text-[12px] font-medium tracking-[0.16em] uppercase text-[#C7AD7A] hover:text-[#F7F5EF] transition-colors"
                >
                  <span>Scroll</span>
                  <ArrowDown className="h-3.5 w-3.5 text-[#B69A62]" strokeWidth={1.35} />
                </a>
              </div>
            </div>

            {/* Right Column: Framed Architectural Plate */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="border border-[#B69A62]/35 bg-[#0A1424] p-3 sm:p-4 flex-1 flex flex-col">
                <ArchitecturalFrame
                  tone="dark"
                  src={ARCHITECTURAL_IMAGES.madrasHighCourt.src}
                  alt={ARCHITECTURAL_IMAGES.madrasHighCourt.alt}
                  caption={ARCHITECTURAL_IMAGES.madrasHighCourt.caption}
                  aspectClass="aspect-[3/4] lg:h-full lg:aspect-auto min-h-[380px]"
                  className="flex-1 flex flex-col"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION A: ABOUT (Warm Ivory Broadsheet Spread) */}
      <section id="about-section" className="bg-[#F7F5EF] border-b border-[#E5E0D5]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-16 sm:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <p className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-[#343B46]">
                The Chambers
              </p>
              <div className="mt-3 h-px w-10 bg-[#B69A62]" aria-hidden="true" />
              <h2 className="mt-4 font-serif text-[34px] sm:text-[42px] font-medium leading-[1.14] text-[#101D32] text-balance">
                A Legal Practice Based in Chennai
              </h2>
              <p className="mt-6 font-sans text-[16px] sm:text-[17px] leading-[1.75] text-[#343B46] max-w-[64ch]">
                {FIRM_INFO.aboutSummaryText}
              </p>
              <div className="mt-8">
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className="focus-ring-light inline-flex items-center gap-2 font-sans text-[14px] font-medium text-[#101D32] border-b border-[#B69A62] pb-1 hover:text-[#343B46] transition-colors"
                >
                  <span>About the Firm</span>
                  <ArrowRight className="h-4 w-4 text-[#B69A62]" strokeWidth={1.35} />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ArchitecturalFrame
                src={ARCHITECTURAL_IMAGES.courthouseColonnade.src}
                alt={ARCHITECTURAL_IMAGES.courthouseColonnade.alt}
                caption={ARCHITECTURAL_IMAGES.courthouseColonnade.caption}
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: PRACTICE AREAS (Ruled 3x3 Gazette Matrix) */}
      <section className="bg-[#FFFFFF] border-b border-[#E5E0D5]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-16 sm:py-22">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8">
            <div>
              <p className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-[#343B46]">
                Areas of Work
              </p>
              <div className="mt-3 h-px w-10 bg-[#B69A62]" aria-hidden="true" />
              <h2 className="mt-4 font-serif text-[34px] sm:text-[42px] font-medium leading-[1.14] text-[#101D32]">
                Practice Areas
              </h2>
            </div>
            <a
              href="/practice-areas"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/practice-areas');
              }}
              className="focus-ring-light inline-flex items-center gap-2 font-sans text-[14px] font-medium text-[#101D32] border-b border-[#B69A62] pb-1 self-start sm:self-auto"
            >
              <span>Complete Practice Index</span>
              <ArrowRight className="h-4 w-4 text-[#B69A62]" strokeWidth={1.35} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-[#E5E0D5] gap-px border border-[#E5E0D5]">
            {PRACTICE_AREAS.map((area) => (
              <a
                key={area.slug}
                href={`/practice-areas#${area.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/practice-areas#${area.slug}`);
                }}
                className="focus-ring-light group relative bg-[#FFFFFF] hover:bg-[#F7F5EF] p-7 sm:p-8 flex flex-col justify-between transition-colors duration-200"
              >
                <span
                  className="absolute top-0 left-0 right-0 h-[2px] bg-[#B69A62] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  aria-hidden="true"
                />
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-[28px] font-medium leading-none text-[#B69A62] tabular-nums">
                      {area.number}
                    </span>
                    <PracticeIcon iconKey={area.iconKey} className="h-5 w-5 text-[#101D32]" />
                  </div>
                  <h3 className="mt-5 font-serif text-[23px] font-medium leading-[1.26] text-[#101D32]">
                    {area.homeTitle}
                  </h3>
                  <p className="mt-3 font-sans text-[13.5px] leading-[1.6] italic text-[#343B46]">
                    {area.summaryPlaceholder}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E5E0D5] flex items-center justify-between font-sans text-[13px] font-medium text-[#101D32]">
                  <span>View section</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#B69A62] transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={1.35}
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION C: FORUMS OF APPEARANCE (Deep Navy Engraved Roll) */}
      <section className="bg-[#0A1424] text-[#F7F5EF] border-b border-[#B69A62]/30">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-16 sm:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-[104px]">
              <p className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-[#C7AD7A]">
                Institutional Roll
              </p>
              <div className="mt-3 h-px w-10 bg-[#B69A62]" aria-hidden="true" />
              <h2 className="mt-4 font-serif text-[34px] sm:text-[40px] font-medium leading-[1.14] text-[#F7F5EF]">
                Forums of Appearance
              </h2>
              <p className="mt-4 font-sans text-[15px] leading-[1.68] text-[#F7F5EF]/80">
                Judicial, quasi-judicial, and arbitral forums across Chennai, Tamil Nadu, and India.
              </p>
            </div>

            <div className="lg:col-span-8 border-t border-[#B69A62]/40">
              {FORUMS_ROLL.map((forum) => (
                <div
                  key={forum.numeral}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-5 border-b border-[#B69A62]/25 items-baseline"
                >
                  <div className="sm:col-span-2 font-serif text-[16px] text-[#C7AD7A] tracking-[0.1em]">
                    {forum.numeral}.
                  </div>
                  <div className="sm:col-span-5 font-serif text-[23px] font-medium text-[#F7F5EF]">
                    {forum.name}
                  </div>
                  <div className="sm:col-span-5 font-sans text-[14px] leading-[1.6] text-[#F7F5EF]/80">
                    {forum.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION D: PARTNERS */}
      <section className="bg-[#F7F5EF] border-b border-[#E5E0D5]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-16 sm:py-22">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E5E0D5]">
            <div>
              <p className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-[#343B46]">
                Partnership Roll
              </p>
              <div className="mt-3 h-px w-10 bg-[#B69A62]" aria-hidden="true" />
              <h2 className="mt-4 font-serif text-[34px] sm:text-[42px] font-medium leading-[1.14] text-[#101D32]">
                Partners
              </h2>
            </div>
            <a
              href="/partners"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/partners');
              }}
              className="focus-ring-light inline-flex items-center gap-2 font-sans text-[14px] font-medium text-[#101D32] border-b border-[#B69A62] pb-1 self-start sm:self-auto"
            >
              <span>View partner particulars</span>
              <ArrowRight className="h-4 w-4 text-[#B69A62]" strokeWidth={1.35} />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PARTNERS.map((partner) => (
              <a
                key={partner.id}
                href={`/partners#${partner.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/partners#${partner.id}`);
                }}
                className="focus-ring-light group bg-[#FFFFFF] border border-[#E5E0D5] p-4 flex flex-col hover:border-[#B69A62] transition-colors duration-200"
              >
                <div className="aspect-[4/5] w-full border border-dashed border-[#E5E0D5] bg-[#F7F5EF] flex flex-col items-center justify-center px-4 text-center">
                  <div className="h-14 w-14 border border-[#B69A62]/60 flex items-center justify-center">
                    <span className="font-serif text-[22px] font-medium tracking-[0.12em] text-[#101D32]">
                      {partner.initials}
                    </span>
                  </div>
                  <span className="mt-4 font-sans text-[10.5px] font-medium tracking-[0.14em] uppercase text-[#101D32]">
                    To Be Supplied By Firm
                  </span>
                  <span className="mt-1 font-sans text-[13px] italic text-[#343B46]">
                    [Partner photograph]
                  </span>
                </div>

                <div className="mt-5 px-1 pb-1">
                  <h3 className="font-serif text-[22px] font-medium leading-[1.25] text-[#101D32] group-hover:text-[#343B46] transition-colors">
                    {partner.name}
                  </h3>
                  <p className="mt-1 font-sans text-[12px] tracking-[0.12em] uppercase text-[#343B46]">
                    {partner.designation}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION E: INSIGHTS (Broadsheet Editorial Hierarchy) */}
      <section className="bg-[#FFFFFF] border-b border-[#E5E0D5]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-16 sm:py-22">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E5E0D5]">
            <div>
              <p className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-[#343B46]">
                Academic & Statutory Reference
              </p>
              <div className="mt-3 h-px w-10 bg-[#B69A62]" aria-hidden="true" />
              <h2 className="mt-4 font-serif text-[34px] sm:text-[42px] font-medium leading-[1.14] text-[#101D32]">
                Insights & Publications
              </h2>
            </div>
            <a
              href="/insights"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/insights');
              }}
              className="focus-ring-light inline-flex items-center gap-2 font-sans text-[14px] font-medium text-[#101D32] border-b border-[#B69A62] pb-1 self-start sm:self-auto"
            >
              <span>All publications</span>
              <ArrowRight className="h-4 w-4 text-[#B69A62]" strokeWidth={1.35} />
            </a>
          </div>

          {/* Lead Publication Row */}
          {leadArticle && (
            <article className="py-9 border-b border-[#E5E0D5] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <ArchitecturalFrame
                  src={ARCHITECTURAL_IMAGES.stoneArches.src}
                  alt={ARCHITECTURAL_IMAGES.stoneArches.alt}
                  aspectClass="aspect-[4/3]"
                />
              </div>
              <div className="lg:col-span-7">
                <div className="font-sans text-[12px] tracking-[0.06em] uppercase text-[#343B46]">
                  <span>{leadArticle.date}</span>
                  <span className="mx-2 text-[#B69A62]" aria-hidden="true">
                    ·
                  </span>
                  <span>{leadArticle.topic}</span>
                </div>
                <h3 className="mt-3 font-serif text-[28px] sm:text-[34px] font-medium leading-[1.2] text-[#101D32]">
                  <a
                    href={`/insights/${leadArticle.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/insights/${leadArticle.slug}`);
                    }}
                    className="focus-ring-light hover:text-[#343B46] transition-colors"
                  >
                    {leadArticle.title}
                  </a>
                </h3>
                <p className="mt-3 font-sans text-[14px] text-[#343B46]">
                  Forum: {leadArticle.forum}
                </p>
                <p className="mt-4 font-sans text-[14.5px] leading-[1.65] italic text-[#343B46] border border-dashed border-[#E5E0D5] bg-[#F7F5EF]/60 px-4 py-3">
                  {leadArticle.abstractPlaceholder}
                </p>
                <div className="mt-6">
                  <a
                    href={`/insights/${leadArticle.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/insights/${leadArticle.slug}`);
                    }}
                    className="focus-ring-light inline-flex items-center gap-2 font-sans text-[14px] font-medium text-[#101D32] border-b border-[#B69A62] pb-1"
                  >
                    <span>Read article</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#B69A62]" strokeWidth={1.35} />
                  </a>
                </div>
              </div>
            </article>
          )}

          {/* Secondary Two Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E5E0D5]">
            {secondaryArticles.map((article, index) => (
              <article
                key={article.slug}
                className={`py-8 ${index === 0 ? 'md:pr-8' : 'md:pl-8'} flex flex-col justify-between`}
              >
                <div>
                  <div className="font-sans text-[12px] tracking-[0.06em] uppercase text-[#343B46]">
                    <span>{article.date}</span>
                    <span className="mx-2 text-[#B69A62]" aria-hidden="true">
                      ·
                    </span>
                    <span>{article.topic}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-[24px] font-medium leading-[1.26] text-[#101D32]">
                    <a
                      href={`/insights/${article.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/insights/${article.slug}`);
                      }}
                      className="focus-ring-light hover:text-[#343B46] transition-colors"
                    >
                      {article.title}
                    </a>
                  </h3>
                  <p className="mt-3 font-sans text-[13.5px] text-[#343B46]">
                    Forum: {article.forum}
                  </p>
                </div>

                <div className="mt-6">
                  <a
                    href={`/insights/${article.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/insights/${article.slug}`);
                    }}
                    className="focus-ring-light inline-flex items-center gap-2 font-sans text-[14px] font-medium text-[#101D32] border-b border-[#B69A62] pb-1"
                  >
                    <span>Read article</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#B69A62]" strokeWidth={1.35} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION F: CAREERS (Primary Navy Closing Band) */}
      <section className="bg-[#101D32] text-[#F7F5EF]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-[#C7AD7A]">
                Chambers Opportunities
              </p>
              <div className="mt-3 h-px w-10 bg-[#B69A62]" aria-hidden="true" />
              <h2 className="mt-4 font-serif text-[34px] sm:text-[40px] font-medium leading-[1.14] text-[#F7F5EF]">
                Careers & Internships
              </h2>
            </div>

            <div className="lg:col-span-8">
              <p className="font-sans text-[16px] sm:text-[17px] leading-[1.72] text-[#F7F5EF]/90 max-w-[66ch]">
                {FIRM_INFO.careersSummaryText}
              </p>
              <div className="mt-7">
                <a
                  href="/careers"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/careers');
                  }}
                  className="focus-ring-dark inline-flex items-center gap-2 font-sans text-[14px] font-medium text-[#C7AD7A] border-b border-[#B69A62] pb-1 hover:text-[#F7F5EF] transition-colors"
                >
                  <span>Careers & Internships</span>
                  <ArrowRight className="h-4 w-4 text-[#B69A62]" strokeWidth={1.35} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
