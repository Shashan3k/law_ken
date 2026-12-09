import { ArrowRight, Info } from 'lucide-react';
import { FIRM_INFO, INSIGHTS_ARTICLES } from '../data/chambersData';
import { PageBanner } from '../components/PageBanner';

interface InsightsPageProps {
  onNavigate: (path: string) => void;
}

export function InsightsPage({ onNavigate }: InsightsPageProps) {
  return (
    <div className="bg-paper">
      <PageBanner
        eyebrow="Academic & Statutory Reference"
        title="Insights & Publications"
      >
        <div className="mt-8 max-w-[780px] border border-bronze/45 bg-navy-deep px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-3.5">
          <Info className="h-4 w-4 text-gold shrink-0 mt-1" strokeWidth={1.35} aria-hidden="true" />
          <p className="font-sans text-[14.5px] leading-[1.65] text-paper/90">
            {FIRM_INFO.insightsEditorialNote}
          </p>
        </div>
      </PageBanner>

      {/* Journal-style list */}
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-12 sm:py-16">
        <div className="divide-y divide-line border-t border-b border-line bg-white">
          {INSIGHTS_ARTICLES.map((article, idx) => (
            <article
              key={article.slug}
              className="p-6 sm:p-9 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              <div className="lg:col-span-3">
                <span className="font-display text-[15px] text-bronze tabular-nums">
                  0{idx + 1}
                </span>
                <p className="mt-2 font-sans text-[13px] font-medium text-navy">
                  {article.date}
                </p>
                <p className="mt-1 font-sans text-[13px] text-ink">
                  {article.topic}
                </p>
              </div>

              <div className="lg:col-span-9 max-w-[680px]">
                <p className="font-sans text-[12px] tracking-[0.08em] uppercase text-ink">
                  {article.forum}
                </p>
                <h2 className="mt-2 font-display text-[26px] sm:text-[30px] font-medium leading-[1.24] text-navy">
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
                </h2>

                <p className="mt-4 font-sans text-[14.5px] leading-[1.65] italic text-ink border border-dashed border-line bg-paper/60 px-4 py-3">
                  {article.abstractPlaceholder}
                </p>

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
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
