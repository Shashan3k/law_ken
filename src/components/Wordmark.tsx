interface WordmarkProps {
  variant?: 'dark' | 'light';
  showDescriptor?: boolean;
  showMonogram?: boolean;
  className?: string;
}

export function Wordmark({
  variant = 'dark',
  showDescriptor = false,
  showMonogram = true,
  className = '',
}: WordmarkProps) {
  const titleColor = variant === 'light' ? 'text-[#F7F5EF]' : 'text-[#101D32]';
  const descriptorColor = variant === 'light' ? 'text-[#C7AD7A]' : 'text-[#343B46]';
  const monogramBorder = variant === 'light' ? 'border-[#B69A62]/70' : 'border-[#B69A62]';
  const monogramText = variant === 'light' ? 'text-[#C7AD7A]' : 'text-[#101D32]';

  return (
    <span className={`inline-flex items-center gap-3.5 ${className}`}>
      {showMonogram && (
        <span
          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center border ${monogramBorder} font-serif text-[14px] font-semibold tracking-[0.14em] ${monogramText}`}
          aria-hidden="true"
        >
          KA
        </span>
      )}
      <span className="inline-flex flex-col">
        <span
          className={`font-serif text-[19px] sm:text-[21px] font-semibold tracking-[0.2em] leading-none whitespace-nowrap ${titleColor}`}
        >
          KEN ADVOCATES
        </span>
        {showDescriptor ? (
          <span
            className={`mt-1.5 font-sans text-[10.5px] font-medium tracking-[0.14em] uppercase whitespace-nowrap ${descriptorColor}`}
          >
            Partnership Firm of Advocates · Chennai
          </span>
        ) : (
          <span className="mt-1.5 h-px w-8 bg-[#B69A62]" aria-hidden="true" />
        )}
      </span>
    </span>
  );
}
