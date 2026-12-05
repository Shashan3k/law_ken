import { ArrowRight, Info } from 'lucide-react';
import { FIRM_INFO, INSIGHTS_ARTICLES } from '../data/chambersData';
import { PageBanner } from '../components/PageBanner';

interface InsightsPageProps {
  onNavigate: (path: string) => void;
}

export function InsightsPage({ onNavigate }: InsightsPageProps) {
  return (
    <div className="bg-[#F7F5EF]">
      <PageBanner
        eyebrow="Academic & Statutory Reference"
        title="Insights & Publications"
      >
        <div className="mt-8 max-w-[780px] border border-[#B69A62]/45 bg-[#0A1424] px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-3.5">
          <Info className="h-4 w-4 text-[#C7AD7A] shrink-0 mt-1" strokeWidth={1.35} aria-hidden="true" />
          <p className="font-sans text-[14.5px] leading-[1.65] text-[#F7F5EF]/90">
            {FIRM_INFO.insightsEditorialNote}
          </p>
        </div>
      </PageBanner>

      {/* Journal-style list */}
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-12 sm:py-16">
        <div className="divide-y divide-[#E5E0D5] border-t border-b border-[#E5E0D5] bg-[#FFFFFF]">
          {INSIGHTS_ARTICLES.map((article, idx) => (
            <article
              key={article.slug}
              className="p-6 sm:p-9 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              <div className="lg:col-span-3">
                <span className="font-serif text-[15px] text-[#B69A62] tabular-nums">
                  0{idx + 1}
                </span>
                <p className="mt-2 font-sans text-[13px] font-medium text-[#101D32]">
                  {article.date}
                </p>
                <p className="mt-1 font-sans text-[13px] text-[#343B46]">
                  {article.topic}
                </p>
              </div>

              <div className="lg:col-span-9 max-w-[680px]">
                <p className="font-sans text-[12px] tracking-[0.08em] uppercase text-[#343B46]">
                  {article.forum}
                </p>
                <h2 className="mt-2 font-serif text-[26px] sm:text-[30px] font-medium leading-[1.24] text-[#101D32]">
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
                </h2>

                <p className="mt-4 font-sans text-[14.5px] leading-[1.65] italic text-[#343B46] border border-dashed border-[#E5E0D5] bg-[#F7F5EF]/60 px-4 py-3">
                  {article.abstractPlaceholder}
                </p>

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
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
