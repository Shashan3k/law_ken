import { ArrowLeft } from 'lucide-react';
import { INSIGHTS_ARTICLES } from '../data/chambersData';
import { PlaceholderBlock } from '../components/PlaceholderBlock';

interface ArticlePageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function ArticlePage({ slug, onNavigate }: ArticlePageProps) {
  const article = INSIGHTS_ARTICLES.find((item) => item.slug === slug);

  if (!article) {
    return (
      <div className="bg-paper py-20 px-5 sm:px-8">
        <div className="mx-auto max-w-[680px] bg-white border border-line p-8 sm:p-10">
          <h1 className="font-display text-[32px] font-medium text-navy">
            Publication not found
          </h1>
          <p className="mt-3 font-sans text-[15px] text-ink">
            The requested note could not be located in the chambers archive.
          </p>
          <div className="mt-6">
            <a
              href="/insights"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/insights');
              }}
              className="focus-ring-light inline-flex items-center gap-2 font-sans text-[14px] font-medium text-navy border-b border-bronze pb-1"
            >
              <ArrowLeft className="h-4 w-4 text-bronze" strokeWidth={1.35} />
              <span>Back to Insights</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-paper">
      {/* Article Header */}
      <div className="bg-navy text-paper border-b border-bronze/35">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-12 sm:py-16">
          <div className="mx-auto max-w-[740px]">
            <a
              href="/insights"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/insights');
              }}
              className="focus-ring-dark inline-flex items-center gap-2 font-sans text-[13px] font-medium text-gold hover:text-paper transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-bronze" strokeWidth={1.35} />
              <span>Back to Insights</span>
            </a>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[12px] tracking-[0.1em] uppercase text-gold">
              <span>{article.date}</span>
              <span className="text-bronze" aria-hidden="true">
                ·
              </span>
              <span>{article.forum}</span>
              <span className="text-bronze" aria-hidden="true">
                ·
              </span>
              <span>{article.topic}</span>
            </div>

            <div className="mt-4 h-px w-12 bg-bronze" aria-hidden="true" />

            <h1 className="mt-5 font-display text-[34px] sm:text-[44px] font-medium leading-[1.14] text-paper text-balance">
              {article.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Article Body Column (~680px) */}
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-12 sm:py-16">
        <article className="mx-auto max-w-[680px] space-y-10">
          <PlaceholderBlock
            label="ABSTRACT · TO BE SUPPLIED BY FIRM"
            text={article.abstractPlaceholder}
          />

          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-[25px] sm:text-[28px] font-medium text-navy">
                {section.heading}
              </h2>
              <div className="mt-2.5 h-px w-8 bg-bronze" aria-hidden="true" />
              <PlaceholderBlock
                className="mt-4"
                label="ARTICLE BODY · PENDING ADVOCATE VERIFICATION"
                text={section.bodyPlaceholder}
              />
            </section>
          ))}

          {/* Statutory Quote Block — subtle top/bottom hairline rules */}
          <blockquote className="my-8 py-6 border-t border-b border-bronze/60 bg-white px-6">
            <span className="block font-sans text-[11px] font-medium tracking-[0.14em] uppercase text-navy mb-2">
              Statutory Extract
            </span>
            <p className="font-display text-[20px] leading-[1.55] italic text-navy">
              {article.statutoryQuotePlaceholder}
            </p>
          </blockquote>

          {/* Related Statutory References Box */}
          <aside className="bg-white border border-line rounded-[2px] p-6 sm:p-7">
            <h2 className="font-sans text-[12px] font-medium tracking-[0.14em] uppercase text-navy pb-3 border-b border-line">
              Related Statutory References
            </h2>
            <ul className="mt-4 space-y-2.5">
              {article.statutoryReferences.map((ref) => (
                <li
                  key={ref}
                  className="flex items-start gap-2.5 font-sans text-[14.5px] leading-[1.6] text-ink"
                >
                  <span
                    className="mt-[9px] h-1.5 w-1.5 shrink-0 bg-bronze"
                    aria-hidden="true"
                  />
                  <span>{ref}</span>
                </li>
              ))}
            </ul>
          </aside>

          <div className="pt-4 border-t border-line">
            <a
              href="/insights"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/insights');
              }}
              className="focus-ring-light inline-flex items-center gap-2 font-sans text-[14px] font-medium text-navy border-b border-bronze pb-1"
            >
              <ArrowLeft className="h-4 w-4 text-bronze" strokeWidth={1.35} />
              <span>Back to Insights</span>
            </a>
          </div>
        </article>
      </div>
    </div>
  );
}
