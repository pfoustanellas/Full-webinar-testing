import { cn } from '@/lib/cn';

type Variant =
  | 'register'
  | 'thankyou'
  | 'thankyou-vip'
  | 'vip'
  | 'book'
  | 'setter'
  | 'home';

export function PageMockup({ variant, className }: { variant: Variant; className?: string }) {
  return (
    <div
      className={cn(
        'relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-subtle bg-bg-base',
        className,
      )}
    >
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-accent-secondary/10" />
      <div className="absolute inset-x-0 top-0 h-7 border-b border-subtle bg-bg-elevated/80 backdrop-blur">
        <div className="flex h-full items-center gap-1.5 px-3">
          <span className="h-1.5 w-1.5 rounded-full bg-fg-muted/60" />
          <span className="h-1.5 w-1.5 rounded-full bg-fg-muted/60" />
          <span className="h-1.5 w-1.5 rounded-full bg-fg-muted/60" />
        </div>
      </div>

      <div className="absolute inset-0 flex items-center justify-center pt-7">{renderBody(variant)}</div>
    </div>
  );
}

function renderBody(variant: Variant) {
  switch (variant) {
    case 'register':
      return (
        <div className="grid h-full w-full grid-cols-2 gap-3 p-4">
          <div className="flex flex-col justify-center gap-2">
            <div className="h-2 w-10 rounded-full bg-accent/50" />
            <div className="h-3 w-11/12 rounded bg-fg-primary/80" />
            <div className="h-3 w-10/12 rounded bg-fg-primary/60" />
            <div className="h-2 w-8/12 rounded bg-fg-muted/40" />
            <div className="mt-2 grid grid-cols-3 gap-1">
              <div className="h-4 rounded bg-fg-primary/20" />
              <div className="h-4 rounded bg-fg-primary/20" />
              <div className="h-4 rounded bg-fg-primary/20" />
              <div className="h-4 rounded bg-fg-primary/20" />
            </div>
          </div>
          <div className="flex flex-col gap-1.5 rounded-lg border border-subtle bg-bg-card/70 p-2.5">
            <div className="h-2 w-8 rounded bg-fg-muted/50" />
            <div className="h-3 rounded bg-bg-elevated/80" />
            <div className="h-3 rounded bg-bg-elevated/80" />
            <div className="h-3 rounded bg-bg-elevated/80" />
            <div className="mt-1 grid grid-cols-2 gap-1">
              <div className="h-6 rounded bg-fg-primary/10 border border-subtle" />
              <div className="h-6 rounded bg-gradient-accent/90" style={{ background: 'linear-gradient(135deg,#7C3AED,#EC4899)' }} />
            </div>
            <div className="mt-1 h-5 rounded bg-gradient-accent/90" style={{ background: 'linear-gradient(135deg,#7C3AED,#EC4899)' }} />
          </div>
        </div>
      );
    case 'thankyou':
    case 'thankyou-vip':
      return (
        <div className="flex h-full w-full flex-col gap-2 p-4">
          <div className="h-2 w-16 rounded-full bg-accent/50" />
          <div className="h-4 w-9/12 rounded bg-fg-primary/80" />
          <div className="h-2 w-7/12 rounded bg-fg-muted/40" />
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="aspect-video rounded bg-bg-card"
                style={{
                  backgroundImage: `radial-gradient(circle at 30% 30%, hsla(${(270 + i * 40) % 360},65%,55%,0.45), transparent 60%)`,
                }}
              />
            ))}
          </div>
          {variant === 'thankyou-vip' && (
            <div className="mt-auto grid grid-cols-3 gap-1 rounded-md border border-accent/40 bg-accent/10 p-1.5">
              <div className="h-3 rounded bg-accent/30" />
              <div className="h-3 rounded bg-accent/30" />
              <div className="h-3 rounded bg-accent/30" />
            </div>
          )}
        </div>
      );
    case 'vip':
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4">
          <div className="h-2 w-14 rounded-full bg-accent/50" />
          <div className="h-4 w-8/12 rounded bg-fg-primary/80" />
          <div className="mt-1 h-2 w-7/12 rounded bg-fg-muted/40" />
          <div className="mt-3 w-10/12 rounded-lg border border-subtle bg-bg-card/70 p-2.5">
            <div className="h-2 w-8 rounded bg-fg-muted/50" />
            <div className="mt-1.5 space-y-1">
              <div className="h-3 rounded bg-bg-elevated/80" />
              <div className="h-3 rounded bg-bg-elevated/80" />
            </div>
            <div className="mt-2 h-5 rounded bg-gradient-accent/90" style={{ background: 'linear-gradient(135deg,#7C3AED,#EC4899)' }} />
          </div>
        </div>
      );
    case 'book':
    case 'setter':
      return (
        <div className="flex h-full w-full flex-col gap-2 p-4">
          <div className="h-2 w-12 rounded-full bg-accent/50" />
          <div className="h-3 w-8/12 rounded bg-fg-primary/80" />
          <div className="mt-2 rounded-lg border border-subtle bg-bg-card/70 p-2">
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: 7 }).map((_, i) => (
                <div
                  key={i}
                  className={cn('aspect-square rounded', i === 2 ? 'bg-accent/40' : 'bg-bg-elevated/60')}
                />
              ))}
            </div>
            <div className="mt-2 grid grid-cols-3 gap-1">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className={cn('h-4 rounded', i === 3 ? 'bg-gradient-accent/90' : 'bg-bg-elevated/70 border border-subtle')}
                  style={i === 3 ? { background: 'linear-gradient(135deg,#7C3AED,#EC4899)' } : undefined}
                />
              ))}
            </div>
          </div>
        </div>
      );
    case 'home':
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-4">
          <div className="h-3 w-7/12 rounded bg-fg-primary/80" />
          <div className="h-2 w-5/12 rounded bg-fg-muted/40" />
          <div className="mt-2 grid w-10/12 grid-cols-3 gap-1.5">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="aspect-square rounded bg-accent/20 border border-accent/30" />
            ))}
          </div>
        </div>
      );
  }
}
