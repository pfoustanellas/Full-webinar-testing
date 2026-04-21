import { theme } from '@/lib/theme';

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span
        aria-hidden
        className="inline-grid h-7 w-7 place-items-center rounded-lg bg-gradient-accent text-white font-bold shadow-glow-soft"
      >
        {theme.brand.logoMark}
      </span>
      <span className="text-[15px] font-semibold tracking-tight text-fg-primary">{theme.brand.name}</span>
    </span>
  );
}
