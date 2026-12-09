const WORDMARKS = {
  dark: '/brand/ken-wordmark-black.webp',
  light: '/brand/ken-wordmark-white.webp',
  gold: '/brand/ken-wordmark-gold.webp',
};

export const BRAND_SEAL = '/brand/ken-seal.webp';

interface WordmarkProps {
  variant?: keyof typeof WORDMARKS;
  className?: string;
}

export function Wordmark({ variant = 'dark', className = '' }: WordmarkProps) {
  return (
    <img
      src={WORDMARKS[variant]}
      alt="KEN Advocates · Since 2002"
      width={827}
      height={174}
      className={`block h-auto w-[178px] sm:w-[215px] ${className}`}
    />
  );
}
