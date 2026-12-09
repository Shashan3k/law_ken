import { DISCLAIMER_CONTENT } from '../data/chambersData';
import { BRAND_SEAL, Wordmark } from './Wordmark';

interface DisclaimerGateProps {
  status: 'pending' | 'declined';
  onAgree: () => void;
  onDecline: () => void;
  onReturnToDisclaimer: () => void;
}

export function DisclaimerGate({
  status,
  onAgree,
  onDecline,
  onReturnToDisclaimer,
}: DisclaimerGateProps) {
  if (status === 'declined') {
    return (
      <div
        className="brand-backdrop min-h-dvh w-full bg-navy-deep text-paper flex flex-col items-center justify-center px-6 py-12"
        role="main"
      >
        <div className="w-full max-w-[540px] border border-bronze/35 bg-navy px-7 py-10 sm:px-12 sm:py-14 text-center">
          <div className="flex justify-center">
            <Wordmark variant="light" />
          </div>
          <div className="mx-auto my-6 h-px w-12 bg-bronze" aria-hidden="true" />
          <h1 className="font-display text-[28px] sm:text-[32px] font-medium tracking-[0.04em] text-paper">
            Access Declined
          </h1>
          <p className="mt-4 font-sans text-[16px] leading-[1.68] text-paper/90">
            {DISCLAIMER_CONTENT.declinedMessage}
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={onReturnToDisclaimer}
              className="focus-ring-dark inline-flex min-h-[44px] items-center justify-center px-4 py-2 font-sans text-[14px] font-medium text-gold underline underline-offset-4 decoration-bronze hover:text-paper transition-colors duration-200 cursor-pointer"
            >
              Return to disclaimer
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="brand-backdrop fixed inset-0 isolate z-50 bg-navy-deep flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-gate-title"
    >
      <img src={BRAND_SEAL} alt="" width={429} height={428} className="pointer-events-none absolute -z-10 -right-36 -bottom-42 w-[min(75vw,52rem)] opacity-10" />
      <div className="w-full max-w-[700px] max-h-[calc(100dvh-2rem)] bg-white border border-bronze/60 rounded-md shadow-2xl flex flex-col overflow-hidden">
        <div className="brand-rule h-[3px] shrink-0" aria-hidden="true" />
        <div className="bg-paper flex flex-col overflow-hidden flex-1">
          {/* Header */}
          <div className="px-5 pt-5 pb-4 sm:px-9 sm:pt-8 sm:pb-6 bg-white border-b border-line shrink-0">
            <div className="flex items-center justify-between gap-4">
              <Wordmark variant="dark" />
              <span className="hidden sm:inline-block font-sans text-[11px] font-bold tracking-[0.12em] uppercase text-brown">
                Bar Council of India · Rule 36
              </span>
            </div>
            <h1
              id="disclaimer-gate-title"
              className="mt-5 text-[22px] sm:text-[30px] font-bold tracking-tight text-navy"
            >
              {DISCLAIMER_CONTENT.heading}
            </h1>
          </div>

          {/* Scrollable body on mobile */}
          <div className="px-5 py-5 sm:px-9 sm:py-6 overflow-y-auto overscroll-contain flex-1" tabIndex={0} role="region" aria-label="Disclaimer text">
            <p className="font-sans text-[15px] sm:text-[16px] leading-[1.68] text-navy font-medium">
              {DISCLAIMER_CONTENT.lead}
            </p>
            <ol className="mt-4 space-y-3.5 list-none pl-0">
              {DISCLAIMER_CONTENT.points.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3.5 font-sans text-[15px] leading-[1.65] text-ink"
                >
                  <span className="text-[13px] font-bold text-brown tabular-nums shrink-0 mt-0.5" aria-hidden="true">
                    {idx + 1}.
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Pinned Equal-Weight Action Bar */}
          <div className="px-5 py-4 sm:px-9 sm:py-5 bg-white border-t border-line shrink-0">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <button
                type="button"
                onClick={onDecline}
                className="focus-ring-light min-h-[46px] w-full px-5 py-3 border border-navy bg-white text-navy font-sans text-[14px] sm:text-[15px] font-medium tracking-[0.03em] rounded-[2px] hover:bg-paper transition-colors duration-200 cursor-pointer"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={onAgree}
                className="focus-ring-light min-h-[46px] w-full px-5 py-3 border border-bronze bg-gold text-navy font-sans text-[14px] sm:text-[15px] font-bold tracking-[0.03em] rounded-sm hover:border-navy transition-colors duration-200 cursor-pointer"
              >
                I Agree
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
