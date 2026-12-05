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
    <div className="bg-[#F7F5EF]">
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
            className="scroll-mt-28 bg-[#FFFFFF] border border-[#E5E0D5] rounded-[2px] p-6 sm:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Portrait Placeholder */}
              <div className="lg:col-span-4 max-w-[320px] w-full">
                <div className="aspect-[4/5] w-full border border-dashed border-[#E5E0D5] bg-[#F7F5EF] flex flex-col items-center justify-center px-6 text-center">
                  <span className="font-serif text-[42px] font-medium tracking-[0.12em] text-[#101D32]">
                    {partner.initials}
                  </span>
                  <span className="mt-4 h-px w-10 bg-[#B69A62]" aria-hidden="true" />
                  <span className="mt-4 font-sans text-[11px] font-medium tracking-[0.14em] uppercase text-[#101D32]">
                    To Be Supplied By Firm
                  </span>
                  <span className="mt-1.5 font-sans text-[13px] italic text-[#343B46]">
                    [Partner photograph]
                  </span>
                </div>
              </div>

              {/* Particulars Table */}
              <div className="lg:col-span-8">
                <div className="flex items-baseline justify-between border-b border-[#E5E0D5] pb-4">
                  <div>
                    <span className="font-serif text-[14px] text-[#B69A62] tracking-[0.12em] tabular-nums">
                      0{index + 1}
                    </span>
                    <h2 className="mt-1 font-serif text-[30px] sm:text-[34px] font-medium text-[#101D32]">
                      {partner.name}
                    </h2>
                  </div>
                  <span className="font-sans text-[12px] font-medium tracking-[0.14em] uppercase text-[#343B46]">
                    {partner.designation}
                  </span>
                </div>

                <dl className="mt-4 divide-y divide-[#E5E0D5]">
                  <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6">
                    <dt className="sm:col-span-5 font-sans text-[12px] font-medium tracking-[0.12em] uppercase text-[#101D32]">
                      Full Name
                    </dt>
                    <dd className="sm:col-span-7 font-sans text-[15px] text-[#343B46]">
                      {partner.name}
                    </dd>
                  </div>

                  <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6">
                    <dt className="sm:col-span-5 font-sans text-[12px] font-medium tracking-[0.12em] uppercase text-[#101D32]">
                      Designation
                    </dt>
                    <dd className="sm:col-span-7 font-sans text-[15px] text-[#343B46]">
                      {partner.designation}
                    </dd>
                  </div>

                  {PARTNER_FIELDS.map((field) => (
                    <div
                      key={field}
                      className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6"
                    >
                      <dt className="sm:col-span-5 font-sans text-[12px] font-medium tracking-[0.12em] uppercase text-[#101D32]">
                        {field}
                      </dt>
                      <dd className="sm:col-span-7 font-sans text-[14px] italic text-[#343B46]">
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
