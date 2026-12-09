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
      className={`border border-dashed border-line bg-white/70 rounded-[2px] ${
        compact ? 'px-3.5 py-2.5' : 'px-5 py-4'
      } ${className}`}
    >
      <span className="block font-sans text-[11px] font-medium tracking-[0.14em] uppercase text-navy mb-1">
        {label}
      </span>
      <p className="font-sans text-[14px] leading-[1.6] italic text-ink">
        {text}
      </p>
    </div>
  );
}
