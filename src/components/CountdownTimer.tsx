'use client';

import { useEffect, useState } from 'react';
import { theme } from '@/lib/theme';

function computeTargetDate(): Date {
  const d = new Date();
  d.setDate(d.getDate() + theme.webinar.daysFromNow);
  d.setHours(theme.webinar.startHourLocal, 0, 0, 0);
  return d;
}

function remaining(target: Date) {
  const ms = Math.max(0, target.getTime() - Date.now());
  const days = Math.floor(ms / 86_400_000);
  const hours = Math.floor((ms % 86_400_000) / 3_600_000);
  const minutes = Math.floor((ms % 3_600_000) / 60_000);
  const seconds = Math.floor((ms % 60_000) / 1000);
  return { days, hours, minutes, seconds };
}

function Cell({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative flex min-w-[64px] items-center justify-center rounded-xl border border-subtle-strong bg-bg-card/80 px-3 py-3 md:min-w-[88px] md:px-5 md:py-4">
        <span className="text-3xl font-semibold tabular-nums tracking-tight text-fg-primary md:text-4xl">
          {value.toString().padStart(2, '0')}
        </span>
      </div>
      <span className="mt-2 text-[11px] uppercase tracking-[0.14em] text-fg-muted md:text-xs">{label}</span>
    </div>
  );
}

export function CountdownTimer({ className = '' }: { className?: string }) {
  const [target] = useState(() => computeTargetDate());
  const [time, setTime] = useState(() => remaining(target));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const id = window.setInterval(() => setTime(remaining(target)), 1000);
    return () => window.clearInterval(id);
  }, [target]);

  return (
    <div className={className}>
      <div className="flex items-center justify-start gap-2 md:gap-4" suppressHydrationWarning>
        <Cell value={mounted ? time.days : theme.webinar.daysFromNow} label="Days" />
        <span className="mt-[-18px] text-2xl text-fg-muted md:text-3xl">:</span>
        <Cell value={mounted ? time.hours : 0} label="Hours" />
        <span className="mt-[-18px] text-2xl text-fg-muted md:text-3xl">:</span>
        <Cell value={mounted ? time.minutes : 0} label="Minutes" />
        <span className="mt-[-18px] hidden text-2xl text-fg-muted md:inline md:text-3xl">:</span>
        <div className="hidden md:block">
          <Cell value={mounted ? time.seconds : 0} label="Seconds" />
        </div>
      </div>
      <p className="mt-4 text-sm text-fg-secondary" suppressHydrationWarning>
        Live{' '}
        {target.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })} at{' '}
        {target.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}
      </p>
    </div>
  );
}
