export function SocialProofLogos({ className = '' }: { className?: string }) {
  const LOGOS = [
    { name: 'Helix', mark: '◇' },
    { name: 'Northline', mark: '◆' },
    { name: 'Orbit', mark: '●' },
    { name: 'Foundry', mark: '▲' },
    { name: 'Vanta Coaching', mark: '✦' },
    { name: 'Apex Labs', mark: '❖' },
  ];
  return (
    <div className={className}>
      <p className="text-[11px] uppercase tracking-[0.18em] text-fg-muted">
        Trusted by 2,000+ coaches, consultants & agency founders
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3 opacity-80">
        {LOGOS.map((l) => (
          <span key={l.name} className="inline-flex items-center gap-1.5 text-[13px] font-medium text-fg-secondary">
            <span aria-hidden className="text-fg-primary/70">
              {l.mark}
            </span>
            {l.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Testimonial({
  quote,
  name,
  role,
  initials,
}: {
  quote: string;
  name: string;
  role: string;
  initials: string;
}) {
  return (
    <figure className="flex flex-col gap-4 rounded-2xl border border-subtle bg-bg-card/60 p-5 md:p-6">
      <div className="flex items-center gap-1 text-accent">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
            <path d="M10 1.5l2.6 5.3 5.9.85-4.25 4.14 1 5.86L10 14.9l-5.25 2.76 1-5.86L1.5 7.65l5.9-.85L10 1.5z" />
          </svg>
        ))}
      </div>
      <blockquote className="text-[15px] leading-relaxed text-fg-primary">"{quote}"</blockquote>
      <figcaption className="mt-auto flex items-center gap-3">
        <span className="inline-grid h-10 w-10 place-items-center rounded-full bg-gradient-accent text-[13px] font-semibold text-white">
          {initials}
        </span>
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-fg-primary">{name}</span>
          <span className="text-xs text-fg-muted">{role}</span>
        </div>
      </figcaption>
    </figure>
  );
}
