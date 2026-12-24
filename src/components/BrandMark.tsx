interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

export function BrandMark({ size = 'md', variant = 'dark' }: BrandMarkProps) {
  const dimensions =
    size === 'sm'
      ? 'w-11 h-11 rounded-lg'
      : size === 'lg'
        ? 'w-16 h-16 rounded-xl'
        : 'w-12 h-12 sm:w-14 sm:h-14 rounded-xl';

  const bg =
    variant === 'light'
      ? 'bg-[#18222F] border-[#B91C1C]/80 text-white'
      : 'bg-[#18222F] border-[#B91C1C]/85 text-white';

  return (
    <span
      className={`inline-flex flex-col items-center justify-center ${dimensions} ${bg} border-2 shadow-sm shrink-0 select-none relative overflow-hidden`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 14"
        className={size === 'sm' ? 'w-4 h-2.5 -mb-0.5 text-[#F87171]' : 'w-5 h-3 -mb-0.5 text-[#F87171]'}
        fill="currentColor"
      >
        <path d="M12 1L7.5 6.5h2.2L6 11h4.8v2h2.4v-2H18l-3.7-4.5h2.2L12 1z" />
      </svg>
      <span
        className={`font-display leading-none tracking-tight ${
          size === 'sm' ? 'text-[10px]' : size === 'lg' ? 'text-lg' : 'text-[12px] sm:text-[13px]'
        }`}
      >
        CFLD
      </span>
    </span>
  );
}
