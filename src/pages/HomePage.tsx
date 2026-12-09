import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  ARCHITECTURAL_IMAGES,
  FIRM_INFO,
  FORUMS_ROLL,
  INSIGHTS_ARTICLES,
  PARTNERS,
  PRACTICE_AREAS,
} from '../data/chambersData';
import { ArchitecturalFrame } from '../components/ArchitecturalFrame';
import { PracticeIcon } from '../components/PracticeIcon';
import { BRAND_SEAL } from '../components/Wordmark';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [leadArticle, ...secondaryArticles] = INSIGHTS_ARTICLES;

  return (
    <div>
      <section aria-labelledby="home-title" className="brand-backdrop bg-navy text-white">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-2 lg:gap-14 lg:px-10 lg:py-16">
          <div className="@container">
            <p className="flex items-center gap-3 text-xs font-bold tracking-[0.18em] text-gold">
              <span className="brand-rule h-px w-9 shrink-0" aria-hidden="true" />
              {FIRM_INFO.locationLabel}
            </p>
            <h1 id="home-title" className="mt-5 text-[clamp(3.1rem,9.5vw,6.6rem)] font-black leading-[0.92] tracking-[-0.06em] lg:text-[clamp(3.1rem,18.2cqw,6.6rem)]">
              KEN <span className="block">Advocates</span>
            </h1>
            <p className="mt-6 text-base font-semibold text-gold sm:text-lg">Partnership Firm of Advocates</p>
            <p className="mt-3 max-w-[43ch] text-base leading-relaxed text-paper/85 sm:text-lg">
              {FIRM_INFO.heroSupportingText}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="/practice-areas"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('/practice-areas');
                }}
                className="focus-ring-dark inline-flex min-h-12 items-center gap-5 rounded-sm bg-gold px-5 py-3 text-sm font-bold text-navy transition-colors hover:bg-white"
              >
                Practice Areas <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="/about"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('/about');
                }}
                className="focus-ring-dark inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-gold"
              >
                About the Firm <ArrowUpRight className="size-4 text-gold" aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="relative overflow-hidden rounded-sm border border-bronze/65 bg-navy-deep">
            <img
              src={ARCHITECTURAL_IMAGES.madrasHighCourt.src}
              alt={ARCHITECTURAL_IMAGES.madrasHighCourt.alt}
              width={896}
              height={1200}
              fetchPriority="high"
              className="h-[clamp(16rem,49vw,32rem)] w-full object-cover object-[center_37%]"
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-navy-deep/95 via-transparent" aria-hidden="true" />
            <img
              src={BRAND_SEAL}
              alt=""
              width={429}
              height={428}
              className="absolute right-3 bottom-13 size-18 sm:right-5 sm:bottom-15 sm:size-24 lg:size-27"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-3 px-4 py-4 text-xs leading-snug text-white sm:px-5 sm:text-sm">
              <span className="h-px w-5 shrink-0 bg-gold" aria-hidden="true" />
              Madras High Court · Architectural study
            </figcaption>
          </figure>
        </div>
        <div className="brand-rule h-[2px]" aria-hidden="true" />
      </section>

      <div className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-[1280px] gap-4 px-5 py-5 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-6 sm:px-8 lg:px-10">
          <span className="text-xs font-bold tracking-[0.14em] text-brown uppercase">Chambers</span>
          <address className="text-sm leading-relaxed text-ink not-italic">{FIRM_INFO.address}</address>
        </div>
      </div>

      {/* SECTION A: ABOUT (Warm Ivory Broadsheet Spread) */}
      <section id="about-section" className="bg-paper border-b border-line">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-16 sm:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <p className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-ink">
                The Chambers
              </p>
              <div className="mt-3 h-px w-10 bg-bronze" aria-hidden="true" />
              <h2 className="mt-4 font-display tracking-tight text-[34px] sm:text-[42px] font-bold leading-[1.14] text-navy text-balance">
                A legal practice based in Chennai
              </h2>
              <p className="mt-6 font-sans text-[16px] sm:text-[17px] leading-[1.75] text-ink max-w-[64ch]">
                {FIRM_INFO.aboutSummaryText}
              </p>
              <div className="mt-8">
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className="focus-ring-light inline-flex items-center gap-2 font-sans text-[14px] font-medium text-navy border-b border-bronze pb-1 hover:text-ink transition-colors"
                >
                  <span>About the Firm</span>
                  <ArrowRight className="h-4 w-4 text-bronze" strokeWidth={1.35} />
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
      <section className="bg-white border-b border-line">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-16 sm:py-22">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8">
            <div>
              <h2 className="font-display tracking-tight text-[34px] sm:text-[42px] font-bold leading-[1.14] text-navy">
                Practice Areas
              </h2>
            </div>
            <a
              href="/practice-areas"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/practice-areas');
              }}
              className="focus-ring-light inline-flex items-center gap-2 font-sans text-[14px] font-medium text-navy border-b border-bronze pb-1 self-start sm:self-auto"
            >
              <span>View all practice areas</span>
              <ArrowRight className="h-4 w-4 text-bronze" strokeWidth={1.35} />
            </a>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PRACTICE_AREAS.map((area) => (
              <a
                key={area.slug}
                href={`/practice-areas#${area.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/practice-areas#${area.slug}`);
                }}
                className="focus-ring-light group flex items-center gap-4 rounded-sm border border-line bg-paper px-5 py-5 transition-colors duration-200 hover:border-bronze hover:bg-white sm:px-6"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-navy text-gold">
                  <PracticeIcon iconKey={area.iconKey} className="size-5" />
                </span>
                <h3 className="flex-1 text-base font-semibold leading-snug text-navy sm:text-lg">
                  {area.homeTitle}
                </h3>
                <ArrowUpRight className="size-4 shrink-0 text-brown transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION C: FORUMS OF APPEARANCE (Deep Navy Engraved Roll) */}
      <section className="bg-navy-deep text-paper border-b border-bronze/30">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-16 sm:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-[104px]">
              <p className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-gold">
                Institutional Roll
              </p>
              <div className="mt-3 h-px w-10 bg-bronze" aria-hidden="true" />
              <h2 className="mt-4 font-display tracking-tight text-[34px] sm:text-[40px] font-bold leading-[1.14] text-paper">
                Forums of Appearance
              </h2>
              <p className="mt-4 font-sans text-[15px] leading-[1.68] text-paper/80">
                Judicial, quasi-judicial, and arbitral forums across Chennai, Tamil Nadu, and India.
              </p>
            </div>

            <div className="lg:col-span-8 border-t border-bronze/40">
              {FORUMS_ROLL.map((forum) => (
                <div
                  key={forum.numeral}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-5 border-b border-bronze/25 items-baseline"
                >
                  <div className="sm:col-span-2 font-display text-[16px] text-gold tracking-[0.1em]">
                    {forum.numeral}.
                  </div>
                  <div className="sm:col-span-5 font-display text-[23px] font-medium text-paper">
                    {forum.name}
                  </div>
                  <div className="sm:col-span-5 font-sans text-[14px] leading-[1.6] text-paper/80">
                    {forum.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION D: PARTNERS */}
      <section className="bg-paper border-b border-line">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-16 sm:py-22">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-line">
            <div>
              <p className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-ink">
                Partnership Roll
              </p>
              <div className="mt-3 h-px w-10 bg-bronze" aria-hidden="true" />
              <h2 className="mt-4 font-display tracking-tight text-[34px] sm:text-[42px] font-bold leading-[1.14] text-navy">
                Partners
              </h2>
            </div>
            <a
              href="/partners"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/partners');
              }}
              className="focus-ring-light inline-flex items-center gap-2 font-sans text-[14px] font-medium text-navy border-b border-bronze pb-1 self-start sm:self-auto"
            >
              <span>View partner particulars</span>
              <ArrowRight className="h-4 w-4 text-bronze" strokeWidth={1.35} />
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
                className="focus-ring-light group bg-white border border-line p-4 flex flex-col hover:border-bronze transition-colors duration-200"
              >
                <div className="flex size-13 items-center justify-center rounded-full border border-bronze/45 bg-paper text-lg font-bold tracking-tight text-navy" aria-hidden="true">
                  {partner.initials}
                </div>

                <div className="mt-5 px-1 pb-1">
                  <h3 className="font-display text-[22px] font-medium leading-[1.25] text-navy group-hover:text-ink transition-colors">
                    {partner.name}
                  </h3>
                  <p className="mt-1 font-sans text-[12px] tracking-[0.12em] uppercase text-ink">
                    {partner.designation}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION E: INSIGHTS (Broadsheet Editorial Hierarchy) */}
      <section className="bg-white border-b border-line">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-16 sm:py-22">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-line">
            <div>
              <p className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-ink">
                Academic & Statutory Reference
              </p>
              <div className="mt-3 h-px w-10 bg-bronze" aria-hidden="true" />
              <h2 className="mt-4 font-display tracking-tight text-[34px] sm:text-[42px] font-bold leading-[1.14] text-navy">
                Insights & Publications
              </h2>
            </div>
            <a
              href="/insights"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/insights');
              }}
              className="focus-ring-light inline-flex items-center gap-2 font-sans text-[14px] font-medium text-navy border-b border-bronze pb-1 self-start sm:self-auto"
            >
              <span>All publications</span>
              <ArrowRight className="h-4 w-4 text-bronze" strokeWidth={1.35} />
            </a>
          </div>

          {/* Lead Publication Row */}
          {leadArticle && (
            <article className="py-9 border-b border-line grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <ArchitecturalFrame
                  src={ARCHITECTURAL_IMAGES.stoneArches.src}
                  alt={ARCHITECTURAL_IMAGES.stoneArches.alt}
                  aspectClass="aspect-[4/3]"
                />
              </div>
              <div className="lg:col-span-7">
                <div className="font-sans text-[12px] tracking-[0.06em] uppercase text-ink">
                  <span>{leadArticle.date}</span>
                  <span className="mx-2 text-bronze" aria-hidden="true">
                    ·
                  </span>
                  <span>{leadArticle.topic}</span>
                </div>
                <h3 className="mt-3 font-display text-[28px] sm:text-[34px] font-medium leading-[1.2] text-navy">
                  <a
                    href={`/insights/${leadArticle.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/insights/${leadArticle.slug}`);
                    }}
                    className="focus-ring-light hover:text-ink transition-colors"
                  >
                    {leadArticle.title}
                  </a>
                </h3>
                <p className="mt-3 font-sans text-[14px] text-ink">
                  Forum: {leadArticle.forum}
                </p>
                <div className="mt-6">
                  <a
                    href={`/insights/${leadArticle.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/insights/${leadArticle.slug}`);
                    }}
                    className="focus-ring-light inline-flex items-center gap-2 font-sans text-[14px] font-medium text-navy border-b border-bronze pb-1"
                  >
                    <span>Read article</span>
                    <ArrowRight className="h-3.5 w-3.5 text-bronze" strokeWidth={1.35} />
                  </a>
                </div>
              </div>
            </article>
          )}

          {/* Secondary Two Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-line">
            {secondaryArticles.map((article, index) => (
              <article
                key={article.slug}
                className={`py-8 ${index === 0 ? 'md:pr-8' : 'md:pl-8'} flex flex-col justify-between`}
              >
                <div>
                  <div className="font-sans text-[12px] tracking-[0.06em] uppercase text-ink">
                    <span>{article.date}</span>
                    <span className="mx-2 text-bronze" aria-hidden="true">
                      ·
                    </span>
                    <span>{article.topic}</span>
                  </div>
                  <h3 className="mt-3 font-display text-[24px] font-medium leading-[1.26] text-navy">
                    <a
                      href={`/insights/${article.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/insights/${article.slug}`);
                      }}
                      className="focus-ring-light hover:text-ink transition-colors"
                    >
                      {article.title}
                    </a>
                  </h3>
                  <p className="mt-3 font-sans text-[13.5px] text-ink">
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
                    className="focus-ring-light inline-flex items-center gap-2 font-sans text-[14px] font-medium text-navy border-b border-bronze pb-1"
                  >
                    <span>Read article</span>
                    <ArrowRight className="h-3.5 w-3.5 text-bronze" strokeWidth={1.35} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION F: CAREERS (Primary Navy Closing Band) */}
      <section className="bg-navy text-paper">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-gold">
                Chambers Opportunities
              </p>
              <div className="mt-3 h-px w-10 bg-bronze" aria-hidden="true" />
              <h2 className="mt-4 font-display tracking-tight text-[34px] sm:text-[40px] font-bold leading-[1.14] text-paper">
                Careers & Internships
              </h2>
            </div>

            <div className="lg:col-span-8">
              <p className="font-sans text-[16px] sm:text-[17px] leading-[1.72] text-paper/90 max-w-[66ch]">
                {FIRM_INFO.careersSummaryText}
              </p>
              <div className="mt-7">
                <a
                  href="/careers"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/careers');
                  }}
                  className="focus-ring-dark inline-flex items-center gap-2 font-sans text-[14px] font-medium text-gold border-b border-bronze pb-1 hover:text-paper transition-colors"
                >
                  <span>Careers & Internships</span>
                  <ArrowRight className="h-4 w-4 text-bronze" strokeWidth={1.35} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
