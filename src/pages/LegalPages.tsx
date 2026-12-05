import { DISCLAIMER_CONTENT, FIRM_INFO } from '../data/chambersData';
import { PageBanner } from '../components/PageBanner';
import { PlaceholderBlock } from '../components/PlaceholderBlock';

const PRIVACY_SECTIONS = [
  {
    id: 'information-collected',
    numeral: '01',
    title: 'Information Collected',
    placeholder:
      '[Privacy policy section – pending partner review. Details of basic contact particulars voluntarily submitted via email or the General Inquiry form, and standard server request logs without tracking cookies or marketing profiles.]',
  },
  {
    id: 'purpose-of-use',
    numeral: '02',
    title: 'Purpose of Use',
    placeholder:
      '[Privacy policy section – pending partner review. Explanation that submitted particulars are processed strictly for responding to factual inquiries, academic correspondence, or internship and associate applications in accordance with the Digital Personal Data Protection Act, 2023.]',
  },
  {
    id: 'data-retention-security',
    numeral: '03',
    title: 'Data Retention & Security',
    placeholder:
      '[Privacy policy section – pending partner review. Description of retention duration, reasonable administrative and technical safeguards, and procedures for withdrawal of consent or correction under the Digital Personal Data Protection Act, 2023.]',
  },
  {
    id: 'contact-for-data-queries',
    numeral: '04',
    title: 'Contact for Data Queries',
    placeholder:
      `[Privacy policy section – pending partner review. Queries regarding personal data handling may be addressed to ${FIRM_INFO.email}.]`,
  },
];

export function PrivacyPolicyPage() {
  return (
    <div className="bg-[#F7F5EF]">
      <PageBanner
        eyebrow="Statutory Compliance · Digital Personal Data Protection Act, 2023"
        title="Privacy Policy"
      >
        <p className="mt-3 font-sans text-[14px] italic text-[#C7AD7A]">
          Last updated: [Date to be supplied by firm]
        </p>
      </PageBanner>

      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-[104px]">
            <nav aria-label="Privacy policy contents" className="border-t border-[#E5E0D5]">
              {PRIVACY_SECTIONS.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="focus-ring-light flex items-center gap-3 py-3.5 border-b border-[#E5E0D5] font-sans text-[14px] text-[#343B46] hover:text-[#101D32]"
                >
                  <span className="font-serif text-[14px] text-[#B69A62] tabular-nums">
                    {sec.numeral}
                  </span>
                  <span>{sec.title}</span>
                </a>
              ))}
            </nav>
          </aside>

          <div className="lg:col-span-8 max-w-[680px] space-y-10">
            {PRIVACY_SECTIONS.map((sec) => (
              <section key={sec.id} id={sec.id} className="scroll-mt-28">
                <span className="font-serif text-[16px] text-[#B69A62] tabular-nums">
                  {sec.numeral}
                </span>
                <h2 className="mt-1 font-serif text-[28px] font-medium text-[#101D32]">
                  {sec.title}
                </h2>
                <PlaceholderBlock className="mt-4" text={sec.placeholder} />
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const TERMS_SECTIONS = [
  {
    id: 'no-advocate-client-relationship',
    numeral: '02',
    title: 'No Advocate–Client Relationship',
    placeholder:
      '[Terms of use section – pending partner review. Confirmation that browsing this website or transmitting an electronic inquiry does not establish an advocate–client relationship prior to a formal conflict check and written engagement.]',
  },
  {
    id: 'informational-reference',
    numeral: '03',
    title: 'Informational Reference Only',
    placeholder:
      '[Terms of use section – pending partner review. Clarification that statutory notes and reference materials are provided solely for informational purposes and do not constitute formal legal opinions.]',
  },
  {
    id: 'intellectual-property',
    numeral: '04',
    title: 'Intellectual Property & Permissible Use',
    placeholder:
      '[Terms of use section – pending partner review. Terms governing reproduction, citation, and permissible non-commercial reference to material published on this website.]',
  },
  {
    id: 'governing-law',
    numeral: '05',
    title: 'Limitation of Liability & Governing Law',
    placeholder:
      '[Terms of use section – pending partner review. Governing law (Republic of India) and jurisdiction of courts in Chennai, Tamil Nadu.]',
  },
];

export function TermsOfUsePage() {
  return (
    <div className="bg-[#F7F5EF]">
      <PageBanner
        eyebrow="Bar Council of India Rule 36 · Legal Notices"
        title="Disclaimer & Terms of Use"
      >
        <p className="mt-3 font-sans text-[14px] italic text-[#C7AD7A]">
          Last updated: [Date to be supplied by firm]
        </p>
      </PageBanner>

      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-[104px]">
            <nav aria-label="Terms of use contents" className="border-t border-[#E5E0D5]">
              <a
                href="#regulatory-disclaimer"
                className="focus-ring-light flex items-center gap-3 py-3.5 border-b border-[#E5E0D5] font-sans text-[14px] text-[#343B46] hover:text-[#101D32]"
              >
                <span className="font-serif text-[14px] text-[#B69A62] tabular-nums">01</span>
                <span>Regulatory Disclaimer</span>
              </a>
              {TERMS_SECTIONS.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="focus-ring-light flex items-center gap-3 py-3.5 border-b border-[#E5E0D5] font-sans text-[14px] text-[#343B46] hover:text-[#101D32]"
                >
                  <span className="font-serif text-[14px] text-[#B69A62] tabular-nums">
                    {sec.numeral}
                  </span>
                  <span>{sec.title}</span>
                </a>
              ))}
            </nav>
          </aside>

          <div className="lg:col-span-8 max-w-[680px] space-y-10">
            <section id="regulatory-disclaimer" className="scroll-mt-28">
              <span className="font-serif text-[16px] text-[#B69A62] tabular-nums">01</span>
              <h2 className="mt-1 font-serif text-[28px] font-medium text-[#101D32]">
                {DISCLAIMER_CONTENT.heading}
              </h2>
              <div className="mt-4 bg-[#FFFFFF] border border-[#E5E0D5] p-6 sm:p-7">
                <p className="font-sans text-[15.5px] leading-[1.7] text-[#343B46] font-medium">
                  {DISCLAIMER_CONTENT.lead}
                </p>
                <ul className="mt-4 space-y-3">
                  {DISCLAIMER_CONTENT.points.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 font-sans text-[15px] leading-[1.65] text-[#343B46]"
                    >
                      <span
                        className="mt-[9px] h-1.5 w-1.5 shrink-0 bg-[#B69A62]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {TERMS_SECTIONS.map((sec) => (
              <section key={sec.id} id={sec.id} className="scroll-mt-28">
                <span className="font-serif text-[16px] text-[#B69A62] tabular-nums">
                  {sec.numeral}
                </span>
                <h2 className="mt-1 font-serif text-[28px] font-medium text-[#101D32]">
                  {sec.title}
                </h2>
                <PlaceholderBlock className="mt-4" text={sec.placeholder} />
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <div className="bg-[#F7F5EF] py-20 sm:py-28 px-5 sm:px-8">
      <div className="mx-auto max-w-[600px] bg-[#FFFFFF] border border-[#E5E0D5] rounded-[2px] p-8 sm:p-12">
        <span className="font-serif text-[18px] text-[#B69A62] tracking-[0.14em] tabular-nums">
          404
        </span>
        <h1 className="mt-3 font-serif text-[36px] sm:text-[42px] font-medium text-[#101D32]">
          Page not found
        </h1>
        <div className="mt-3 h-px w-10 bg-[#B69A62]" aria-hidden="true" />
        <p className="mt-5 font-sans text-[16px] leading-[1.68] text-[#343B46]">
          The requested page does not exist or has been moved.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="focus-ring-light font-sans text-[14px] font-medium text-[#101D32] border-b border-[#B69A62] pb-1"
          >
            Return to Home
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="focus-ring-light font-sans text-[14px] font-medium text-[#101D32] border-b border-[#B69A62] pb-1"
          >
            Contact Chambers
          </a>
        </div>
      </div>
    </div>
  );
}
