import { DISCLAIMER_CONTENT } from '../data/chambersData';
import { Wordmark } from './Wordmark';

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
        className="min-h-screen w-full bg-[#0A1424] text-[#F7F5EF] flex flex-col items-center justify-center px-6 py-12"
        role="main"
      >
        <div className="w-full max-w-[540px] border border-[#B69A62]/35 bg-[#101D32] px-7 py-10 sm:px-12 sm:py-14 text-center">
          <div className="flex justify-center">
            <Wordmark variant="light" />
          </div>
          <div className="mx-auto my-6 h-px w-12 bg-[#B69A62]" aria-hidden="true" />
          <h1 className="font-serif text-[28px] sm:text-[32px] font-medium tracking-[0.04em] text-[#F7F5EF]">
            Access Declined
          </h1>
          <p className="mt-4 font-sans text-[16px] leading-[1.68] text-[#F7F5EF]/90">
            {DISCLAIMER_CONTENT.declinedMessage}
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={onReturnToDisclaimer}
              className="focus-ring-dark inline-flex min-h-[44px] items-center justify-center px-4 py-2 font-sans text-[14px] font-medium text-[#C7AD7A] underline underline-offset-4 decoration-[#B69A62] hover:text-[#F7F5EF] transition-colors duration-200 cursor-pointer"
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
      className="fixed inset-0 z-50 bg-[#0A1424] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-gate-title"
    >
      <div className="w-full max-w-[700px] max-h-[92vh] bg-[#F7F5EF] border border-[#B69A62]/50 rounded-[2px] flex flex-col overflow-hidden p-1.5 sm:p-2">
        <div className="border border-[#E5E0D5] bg-[#F7F5EF] flex flex-col overflow-hidden flex-1">
          {/* Header */}
          <div className="px-6 pt-6 pb-5 sm:px-9 sm:pt-8 sm:pb-6 bg-[#FFFFFF] border-b border-[#E5E0D5] shrink-0">
            <div className="flex items-center justify-between gap-4">
              <Wordmark variant="dark" />
              <span className="hidden sm:inline-block font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-[#343B46]">
                Bar Council of India · Rule 36
              </span>
            </div>
            <div className="mt-5 h-px w-12 bg-[#B69A62]" aria-hidden="true" />
            <h1
              id="disclaimer-gate-title"
              className="mt-4 font-serif text-[23px] sm:text-[27px] font-semibold tracking-[0.07em] uppercase text-[#101D32]"
            >
              {DISCLAIMER_CONTENT.heading}
            </h1>
          </div>

          {/* Scrollable body on mobile */}
          <div className="px-6 py-5 sm:px-9 sm:py-6 overflow-y-auto flex-1">
            <p className="font-sans text-[15px] sm:text-[16px] leading-[1.68] text-[#101D32] font-medium">
              {DISCLAIMER_CONTENT.lead}
            </p>
            <ol className="mt-4 space-y-3.5 list-none pl-0">
              {DISCLAIMER_CONTENT.points.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3.5 font-sans text-[15px] leading-[1.65] text-[#343B46]"
                >
                  <span className="font-serif text-[15px] font-semibold text-[#101D32] tabular-nums shrink-0 mt-0.5">
                    0{idx + 1}.
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Pinned Equal-Weight Action Bar */}
          <div className="px-6 py-4 sm:px-9 sm:py-5 bg-[#FFFFFF] border-t border-[#E5E0D5] shrink-0">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <button
                type="button"
                onClick={onDecline}
                className="focus-ring-light min-h-[46px] w-full px-5 py-3 border border-[#101D32] bg-[#FFFFFF] text-[#101D32] font-sans text-[14px] sm:text-[15px] font-medium tracking-[0.03em] rounded-[2px] hover:bg-[#F7F5EF] transition-colors duration-200 cursor-pointer"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={onAgree}
                className="focus-ring-light min-h-[46px] w-full px-5 py-3 border border-[#101D32] bg-[#101D32] text-[#F7F5EF] font-sans text-[14px] sm:text-[15px] font-medium tracking-[0.03em] rounded-[2px] hover:bg-[#0A1424] transition-colors duration-200 cursor-pointer"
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
