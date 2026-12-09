import { FIRM_INFO, PARTNERS } from '../data/chambersData';
import { PageBanner } from '../components/PageBanner';

const PARTNER_FIELDS = [
  'State Bar Council of Original Enrolment',
  'Current State Bar Council Roll',
  'Enrolment Number',
  'Date of Enrolment',
  'Bar Association Memberships',
  'Academic Qualifications',
  'Languages Known',
];

export function PartnersPage() {
  return (
    <div className="bg-paper">
      <PageBanner
        eyebrow={FIRM_INFO.locationLabel}
        title="Partners"
        subtitle="Formal register particulars of the partners of KEN Advocates. Enrolment details and academic particulars are pending verification by the respective advocates."
      />

      {/* Partner Register Entries */}
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-12 sm:py-16 space-y-12">
        {PARTNERS.map((partner, index) => (
          <section
            key={partner.id}
            id={partner.id}
            className="scroll-mt-28 bg-white border border-line rounded-[2px] p-6 sm:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Portrait Placeholder */}
              <div className="lg:col-span-4 max-w-[320px] w-full">
                <div className="aspect-[4/5] w-full border border-dashed border-line bg-paper flex flex-col items-center justify-center px-6 text-center">
                  <span className="font-display text-[42px] font-medium tracking-[0.12em] text-navy">
                    {partner.initials}
                  </span>
                  <span className="mt-4 h-px w-10 bg-bronze" aria-hidden="true" />
                  <span className="mt-4 font-sans text-[11px] font-medium tracking-[0.14em] uppercase text-navy">
                    To Be Supplied By Firm
                  </span>
                  <span className="mt-1.5 font-sans text-[13px] italic text-ink">
                    [Partner photograph]
                  </span>
                </div>
              </div>

              {/* Particulars Table */}
              <div className="lg:col-span-8">
                <div className="flex items-baseline justify-between border-b border-line pb-4">
                  <div>
                    <span className="font-display text-[14px] text-bronze tracking-[0.12em] tabular-nums">
                      0{index + 1}
                    </span>
                    <h2 className="mt-1 font-display text-[30px] sm:text-[34px] font-medium text-navy">
                      {partner.name}
                    </h2>
                  </div>
                  <span className="font-sans text-[12px] font-medium tracking-[0.14em] uppercase text-ink">
                    {partner.designation}
                  </span>
                </div>

                <dl className="mt-4 divide-y divide-line">
                  <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6">
                    <dt className="sm:col-span-5 font-sans text-[12px] font-medium tracking-[0.12em] uppercase text-navy">
                      Full Name
                    </dt>
                    <dd className="sm:col-span-7 font-sans text-[15px] text-ink">
                      {partner.name}
                    </dd>
                  </div>

                  <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6">
                    <dt className="sm:col-span-5 font-sans text-[12px] font-medium tracking-[0.12em] uppercase text-navy">
                      Designation
                    </dt>
                    <dd className="sm:col-span-7 font-sans text-[15px] text-ink">
                      {partner.designation}
                    </dd>
                  </div>

                  {PARTNER_FIELDS.map((field) => (
                    <div
                      key={field}
                      className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6"
                    >
                      <dt className="sm:col-span-5 font-sans text-[12px] font-medium tracking-[0.12em] uppercase text-navy">
                        {field}
                      </dt>
                      <dd className="sm:col-span-7 font-sans text-[14px] italic text-ink">
                        [Placeholder — to be supplied by firm]
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
