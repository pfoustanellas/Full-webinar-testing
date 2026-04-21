import { cn } from '@/lib/cn';

export function Section({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn('mx-auto w-full max-w-7xl px-5 md:px-8', className)}>
      {children}
    </section>
  );
}

export function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-subtle bg-bg-card/60 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-fg-secondary">
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-soft" />
      {children}
    </span>
  );
}
