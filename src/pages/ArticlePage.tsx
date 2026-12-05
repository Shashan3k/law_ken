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
      <div className="bg-[#F7F5EF] py-20 px-5 sm:px-8">
        <div className="mx-auto max-w-[680px] bg-[#FFFFFF] border border-[#E5E0D5] p-8 sm:p-10">
          <h1 className="font-serif text-[32px] font-medium text-[#101D32]">
            Publication not found
          </h1>
          <p className="mt-3 font-sans text-[15px] text-[#343B46]">
            The requested note could not be located in the chambers archive.
          </p>
          <div className="mt-6">
            <a
              href="/insights"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/insights');
              }}
              className="focus-ring-light inline-flex items-center gap-2 font-sans text-[14px] font-medium text-[#101D32] border-b border-[#B69A62] pb-1"
            >
              <ArrowLeft className="h-4 w-4 text-[#B69A62]" strokeWidth={1.35} />
              <span>Back to Insights</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F7F5EF]">
      {/* Article Header */}
      <div className="bg-[#101D32] text-[#F7F5EF] border-b border-[#B69A62]/35">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-12 sm:py-16">
          <div className="mx-auto max-w-[740px]">
            <a
              href="/insights"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/insights');
              }}
              className="focus-ring-dark inline-flex items-center gap-2 font-sans text-[13px] font-medium text-[#C7AD7A] hover:text-[#F7F5EF] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#B69A62]" strokeWidth={1.35} />
              <span>Back to Insights</span>
            </a>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[12px] tracking-[0.1em] uppercase text-[#C7AD7A]">
              <span>{article.date}</span>
              <span className="text-[#B69A62]" aria-hidden="true">
                ·
              </span>
              <span>{article.forum}</span>
              <span className="text-[#B69A62]" aria-hidden="true">
                ·
              </span>
              <span>{article.topic}</span>
            </div>

            <div className="mt-4 h-px w-12 bg-[#B69A62]" aria-hidden="true" />

            <h1 className="mt-5 font-serif text-[34px] sm:text-[44px] font-medium leading-[1.14] text-[#F7F5EF] text-balance">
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
              <h2 className="font-serif text-[25px] sm:text-[28px] font-medium text-[#101D32]">
                {section.heading}
              </h2>
              <div className="mt-2.5 h-px w-8 bg-[#B69A62]" aria-hidden="true" />
              <PlaceholderBlock
                className="mt-4"
                label="ARTICLE BODY · PENDING ADVOCATE VERIFICATION"
                text={section.bodyPlaceholder}
              />
            </section>
          ))}

          {/* Statutory Quote Block — subtle top/bottom hairline rules */}
          <blockquote className="my-8 py-6 border-t border-b border-[#B69A62]/60 bg-[#FFFFFF] px-6">
            <span className="block font-sans text-[11px] font-medium tracking-[0.14em] uppercase text-[#101D32] mb-2">
              Statutory Extract
            </span>
            <p className="font-serif text-[20px] leading-[1.55] italic text-[#101D32]">
              {article.statutoryQuotePlaceholder}
            </p>
          </blockquote>

          {/* Related Statutory References Box */}
          <aside className="bg-[#FFFFFF] border border-[#E5E0D5] rounded-[2px] p-6 sm:p-7">
            <h2 className="font-sans text-[12px] font-medium tracking-[0.14em] uppercase text-[#101D32] pb-3 border-b border-[#E5E0D5]">
              Related Statutory References
            </h2>
            <ul className="mt-4 space-y-2.5">
              {article.statutoryReferences.map((ref) => (
                <li
                  key={ref}
                  className="flex items-start gap-2.5 font-sans text-[14.5px] leading-[1.6] text-[#343B46]"
                >
                  <span
                    className="mt-[9px] h-1.5 w-1.5 shrink-0 bg-[#B69A62]"
                    aria-hidden="true"
                  />
                  <span>{ref}</span>
                </li>
              ))}
            </ul>
          </aside>

          <div className="pt-4 border-t border-[#E5E0D5]">
            <a
              href="/insights"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/insights');
              }}
              className="focus-ring-light inline-flex items-center gap-2 font-sans text-[14px] font-medium text-[#101D32] border-b border-[#B69A62] pb-1"
            >
              <ArrowLeft className="h-4 w-4 text-[#B69A62]" strokeWidth={1.35} />
              <span>Back to Insights</span>
            </a>
          </div>
        </article>
      </div>
    </div>
  );
}
