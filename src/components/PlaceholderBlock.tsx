interface PlaceholderBlockProps {
  label?: string;
  text: string;
  className?: string;
  compact?: boolean;
}

export function PlaceholderBlock({
  label = 'TO BE SUPPLIED BY FIRM',
  text,
  className = '',
  compact = false,
}: PlaceholderBlockProps) {
  return (
    <div
      className={`border border-dashed border-[#E5E0D5] bg-[#FFFFFF]/70 rounded-[2px] ${
        compact ? 'px-3.5 py-2.5' : 'px-5 py-4'
      } ${className}`}
    >
      <span className="block font-sans text-[11px] font-medium tracking-[0.14em] uppercase text-[#101D32] mb-1">
        {label}
      </span>
      <p className="font-sans text-[14px] leading-[1.6] italic text-[#343B46]">
        {text}
      </p>
    </div>
  );
}
