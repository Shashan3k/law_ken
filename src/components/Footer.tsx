import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { DISCLAIMER_CONTENT, FIRM_INFO } from '../data/chambersData';
import { Wordmark } from './Wordmark';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenDisclaimerGate: () => void;
}

const FOOTER_PRACTICE_LINKS = [
  { label: 'Commercial Litigation', path: '/practice-areas#commercial-litigation' },
  { label: 'Insolvency', path: '/practice-areas#insolvency-bankruptcy' },
  { label: 'Arbitration', path: '/practice-areas#arbitration-adr' },
  { label: 'Debt Recovery', path: '/practice-areas#banking-debt-recovery' },
  { label: 'Real Estate', path: '/practice-areas#real-estate-tenancy' },
  { label: 'Corporate Advisory', path: '/practice-areas#corporate-advisory-ma' },
];

const FOOTER_NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Partners', path: '/partners' },
  { label: 'Practice Areas', path: '/practice-areas' },
  { label: 'Insights', path: '/insights' },
  { label: 'Careers', path: '/careers' },
  { label: 'Contact', path: '/contact' },
];

export function Footer({ onNavigate, onOpenDisclaimerGate }: FooterProps) {
  const [disclaimerExpanded, setDisclaimerExpanded] = useState(false);

  return (
    <footer className="bg-[#0A1424] text-[#F7F5EF] border-t border-[#B69A62]/40">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 pt-14 pb-10">
        {/* 4-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Col 1: Firm Mark */}
          <div className="lg:col-span-4">
            <Wordmark variant="light" showDescriptor />
            <p className="mt-5 font-sans text-[14px] leading-[1.65] text-[#F7F5EF]/80 max-w-xs">
              Appearing before judicial, quasi-judicial, and arbitral forums in civil, commercial, corporate, insolvency, and related matters.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-[#C7AD7A]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_NAV_LINKS.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.path);
                    }}
                    className="focus-ring-dark font-sans text-[14px] text-[#F7F5EF]/90 hover:text-[#C7AD7A] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Practice */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-[#C7AD7A]">
              Practice
            </h2>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_PRACTICE_LINKS.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.path);
                    }}
                    className="focus-ring-dark font-sans text-[14px] text-[#F7F5EF]/90 hover:text-[#C7AD7A] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-[#C7AD7A]">
              Chambers
            </h2>
            <address className="not-italic mt-4 space-y-3 font-sans text-[14px] leading-[1.6] text-[#F7F5EF]/90">
              <p>{FIRM_INFO.address}</p>
              <p>
                <a
                  href={`mailto:${FIRM_INFO.email}`}
                  className="focus-ring-dark text-[#C7AD7A] hover:text-[#F7F5EF] underline underline-offset-4 transition-colors"
                >
                  {FIRM_INFO.email}
                </a>
              </p>
              <p className="text-[13px] italic text-[#858B95]">
                Telephone: {FIRM_INFO.telephonePlaceholder}
              </p>
            </address>
          </div>
        </div>

        {/* Expandable Disclaimer Accordion */}
        <div className="mt-12 border-t border-[#B69A62]/30 pt-6">
          <button
            type="button"
            onClick={() => setDisclaimerExpanded((prev) => !prev)}
            aria-expanded={disclaimerExpanded}
            aria-controls="footer-disclaimer-panel"
            className="focus-ring-dark w-full min-h-[44px] flex items-center justify-between py-2 text-left cursor-pointer group"
          >
            <span className="font-sans text-[12px] font-medium tracking-[0.14em] uppercase text-[#C7AD7A] group-hover:text-[#F7F5EF] transition-colors">
              Bar Council of India Rule 36 — Disclaimer
            </span>
            <span className="inline-flex items-center gap-2 font-sans text-[12px] text-[#F7F5EF]/80">
              <span>{disclaimerExpanded ? 'Hide' : 'Read full disclaimer'}</span>
              <ChevronDown
                className={`h-4 w-4 text-[#B69A62] transition-transform duration-200 ${
                  disclaimerExpanded ? 'rotate-180' : ''
                }`}
                strokeWidth={1.35}
              />
            </span>
          </button>

          {disclaimerExpanded && (
            <div
              id="footer-disclaimer-panel"
              className="mt-4 bg-[#101D32] border border-[#B69A62]/30 px-5 py-5 sm:px-7 sm:py-6"
            >
              <p className="font-sans text-[14px] leading-[1.65] text-[#F7F5EF]/90">
                {DISCLAIMER_CONTENT.lead}
              </p>
              <ul className="mt-3 space-y-2">
                {DISCLAIMER_CONTENT.points.map((point, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 font-sans text-[13.5px] leading-[1.6] text-[#F7F5EF]/80"
                  >
                    <span
                      className="mt-[8px] h-1 w-1 shrink-0 bg-[#B69A62]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-[#0A1424] border-t border-[#B69A62]/25">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-sans text-[13px] text-[#858B95]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="/privacy-policy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/privacy-policy');
              }}
              className="focus-ring-dark hover:text-[#F7F5EF] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms-of-use"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/terms-of-use');
              }}
              className="focus-ring-dark hover:text-[#F7F5EF] transition-colors"
            >
              Terms of Use
            </a>
            <button
              type="button"
              onClick={onOpenDisclaimerGate}
              className="focus-ring-dark hover:text-[#F7F5EF] transition-colors cursor-pointer"
            >
              Disclaimer
            </button>
          </div>
          <p className="text-[#858B95]">
            © {new Date().getFullYear()} KEN Advocates. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
