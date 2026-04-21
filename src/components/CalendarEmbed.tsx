'use client';

import { useMemo, useState } from 'react';
import { cn } from '@/lib/cn';

/** Visual-only calendar embed, styled like a Cal.com / Calendly widget. */
export function CalendarEmbed({
  durationMinutes = 30,
  label = 'Strategy call',
  subtitle = 'A focused 30-min call to map out your funnel.',
  className,
}: {
  durationMinutes?: number;
  label?: string;
  subtitle?: string;
  className?: string;
}) {
  const days = useMemo(() => {
    const out: { date: Date; slots: string[] }[] = [];
    const slotOptions = ['9:00 am', '10:00 am', '11:30 am', '1:00 pm', '2:30 pm', '4:00 pm'];
    const start = new Date();
    for (let i = 1; i <= 7; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      const day = d.getDay();
      const isWeekend = day === 0 || day === 6;
      // Seeded-ish pseudo random using date
      const seed = d.getDate();
      const slots = slotOptions.filter((_, idx) => (idx + seed) % (isWeekend ? 4 : 2) === 0);
      out.push({ date: d, slots });
    }
    return out;
  }, []);

  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const day = days[selectedDay];

  if (confirmed) {
    return (
      <div className={cn('rounded-2xl border border-subtle bg-bg-card/60 p-8 text-center', className)}>
        <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-success/15 text-success">
          <svg viewBox="0 0 20 20" className="h-6 w-6" fill="none">
            <path d="M5 10.5l3.5 3.5L15 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-fg-primary">You're booked.</h3>
        <p className="mt-2 text-sm text-fg-secondary">
          {day.date.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })} at {selectedSlot}.
          A confirmation + calendar invite are on the way.
        </p>
        <button
          className="mt-6 text-sm font-medium text-accent hover:underline"
          onClick={() => {
            setConfirmed(false);
            setSelectedSlot(null);
          }}
        >
          Pick a different time
        </button>
      </div>
    );
  }

  return (
    <div className={cn('overflow-hidden rounded-2xl border border-subtle bg-bg-card/60', className)}>
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr]">
        <div className="border-b border-subtle p-6 md:border-b-0 md:border-r">
          <div className="text-[11px] uppercase tracking-[0.16em] text-fg-muted">Meeting</div>
          <h3 className="mt-1 text-xl font-semibold text-fg-primary">{label}</h3>
          <p className="mt-2 text-sm text-fg-secondary">{subtitle}</p>
          <div className="mt-5 flex flex-col gap-2 text-sm text-fg-secondary">
            <div className="inline-flex items-center gap-2">
              <svg viewBox="0 0 20 20" className="h-4 w-4 text-fg-muted" fill="none">
                <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.6" />
                <path d="M10 6v4l2.5 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              {durationMinutes} min
            </div>
            <div className="inline-flex items-center gap-2">
              <svg viewBox="0 0 20 20" className="h-4 w-4 text-fg-muted" fill="none">
                <path
                  d="M15 4H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zM7 2v4M13 2v4M3 9h14"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
              Web call (Zoom)
            </div>
            <div className="inline-flex items-center gap-2">
              <svg viewBox="0 0 20 20" className="h-4 w-4 text-fg-muted" fill="none">
                <path
                  d="M10 18s6-5.5 6-10a6 6 0 1 0-12 0c0 4.5 6 10 6 10z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <circle cx="10" cy="8" r="2" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              Timezone detected automatically
            </div>
          </div>
          <div className="mt-6 rounded-lg border border-subtle bg-bg-base/50 p-3 text-xs text-fg-muted">
            Demo embed. In production this is wired to your Cal.com / Calendly.
          </div>
        </div>

        <div className="p-5 md:p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="text-[11px] uppercase tracking-[0.16em] text-fg-muted">Select a time</div>
            <div className="text-xs text-fg-secondary">
              {new Date().toLocaleString(undefined, { month: 'long', year: 'numeric' })}
            </div>
          </div>

          <div className="mb-5 grid grid-cols-7 gap-1.5">
            {days.map((d, i) => {
              const isActive = i === selectedDay;
              const disabled = d.slots.length === 0;
              return (
                <button
                  key={i}
                  onClick={() => !disabled && (setSelectedDay(i), setSelectedSlot(null))}
                  disabled={disabled}
                  className={cn(
                    'flex flex-col items-center rounded-lg border px-1 py-2 text-[11px] transition-all',
                    isActive
                      ? 'border-accent/60 bg-accent/10 text-fg-primary'
                      : 'border-subtle text-fg-secondary hover:border-subtle-strong hover:text-fg-primary',
                    disabled && 'opacity-40 cursor-not-allowed',
                  )}
                >
                  <span className="uppercase tracking-wider">
                    {d.date.toLocaleDateString(undefined, { weekday: 'short' }).slice(0, 3)}
                  </span>
                  <span className="mt-0.5 text-base font-semibold tabular-nums text-fg-primary">{d.date.getDate()}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {day.slots.length === 0 && (
              <div className="col-span-full rounded-lg border border-subtle p-4 text-center text-sm text-fg-muted">
                No availability this day. Try another.
              </div>
            )}
            {day.slots.map((slot) => {
              const active = selectedSlot === slot;
              return (
                <button
                  key={slot}
                  onClick={() => setSelectedSlot(slot)}
                  className={cn(
                    'rounded-lg border px-3 py-2.5 text-sm font-medium transition-all tabular-nums',
                    active
                      ? 'border-accent/70 bg-accent/15 text-fg-primary'
                      : 'border-subtle text-fg-secondary hover:border-subtle-strong hover:text-fg-primary',
                  )}
                >
                  {slot}
                </button>
              );
            })}
          </div>

          <button
            disabled={!selectedSlot}
            onClick={() => setConfirmed(true)}
            className={cn(
              'mt-5 w-full rounded-xl px-5 py-3 text-sm font-medium transition-all',
              selectedSlot
                ? 'bg-gradient-accent text-white hover:shadow-glow'
                : 'bg-bg-elevated text-fg-muted cursor-not-allowed',
            )}
          >
            {selectedSlot ? `Confirm ${selectedSlot}` : 'Select a time'}
          </button>
        </div>
      </div>
    </div>
  );
}
