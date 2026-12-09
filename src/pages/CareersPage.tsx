import { Info } from 'lucide-react';
import { FIRM_INFO } from '../data/chambersData';
import { PageBanner } from '../components/PageBanner';

export function CareersPage() {
  return (
    <div className="bg-paper">
      <PageBanner
        eyebrow={FIRM_INFO.locationLabel}
        title="Careers & Internships"
        subtitle={FIRM_INFO.careersSummaryText}
      />

      {/* Two Columns: Internships & Associates */}
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="bg-white border border-line rounded-[2px] p-7 sm:p-9">
            <span className="font-display text-[20px] text-bronze tabular-nums">01</span>
            <h2 className="mt-3 font-display text-[28px] font-medium text-navy">
              Law Student Internships
            </h2>
            <div className="mt-3 h-px w-10 bg-bronze" aria-hidden="true" />
            <p className="mt-5 font-sans text-[16px] leading-[1.7] text-ink">
              Open to students enrolled in three-year or five-year LL.B. programmes. Interns assist with legal research, case-law compilation, drafting pleadings, and observing court and tribunal proceedings.
            </p>
          </section>

          <section className="bg-white border border-line rounded-[2px] p-7 sm:p-9">
            <span className="font-display text-[20px] text-bronze tabular-nums">02</span>
            <h2 className="mt-3 font-display text-[28px] font-medium text-navy">
              Associate Positions
            </h2>
            <div className="mt-3 h-px w-10 bg-bronze" aria-hidden="true" />
            <p className="mt-5 font-sans text-[16px] leading-[1.7] text-ink">
              Open to advocates enrolled with a State Bar Council with an interest in commercial litigation, insolvency, arbitration, and corporate transactional work.
            </p>
          </section>
        </div>

        {/* Application Procedure & Note Box */}
        <div className="mt-10 bg-white border border-line rounded-[2px] p-7 sm:p-10">
          <div className="max-w-[740px]">
            <h2 className="font-display text-[28px] font-medium text-navy">
              Application Procedure
            </h2>
            <div className="mt-3 h-px w-10 bg-bronze" aria-hidden="true" />
            <p className="mt-5 font-sans text-[16px] leading-[1.7] text-ink">
              Candidates may send their curriculum vitae and a brief covering email indicating preferred internship dates or advocate enrolment particulars to{' '}
              <a
                href={`mailto:${FIRM_INFO.email}`}
                className="focus-ring-light font-medium text-navy underline underline-offset-4 decoration-bronze hover:text-ink"
              >
                {FIRM_INFO.email}
              </a>
              .
            </p>

            {/* Note Box — EXACT TEXT */}
            <div className="mt-7 border border-line border-t-2 border-t-bronze bg-paper px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-3.5">
              <Info className="h-4 w-4 text-navy shrink-0 mt-1" strokeWidth={1.35} aria-hidden="true" />
              <p className="font-sans text-[14.5px] leading-[1.65] text-ink">
                {FIRM_INFO.careersNoteText}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
