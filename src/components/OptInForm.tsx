'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRightIcon } from './Button';
import { cn } from '@/lib/cn';
import { theme } from '@/lib/theme';

type Plan = 'free' | 'vip';

export function OptInForm() {
  const [plan, setPlan] = useState<Plan>('free');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done'>('idle');

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status !== 'idle') return;
    setStatus('submitting');
    window.setTimeout(() => {
      setStatus('done');
      // Fake redirect feel
      window.setTimeout(() => {
        window.location.href = plan === 'vip' ? '/thank-you-vip/' : '/thank-you/';
      }, 600);
    }, 900);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-subtle-strong bg-bg-card/70 p-5 shadow-card-dark backdrop-blur md:p-6"
    >
      <div className="grid gap-3 md:grid-cols-2">
        <Field label="First name" placeholder="Alex" autoComplete="given-name" required />
        <Field label="Email" type="email" placeholder="you@company.com" autoComplete="email" required />
        <div className="md:col-span-2">
          <Field label="Phone (for SMS reminders)" type="tel" placeholder="+1 (555) 123 4567" autoComplete="tel" />
        </div>
      </div>

      <div className="mt-5">
        <p className="mb-2 text-[11px] uppercase tracking-[0.16em] text-fg-muted">Your seat</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <PlanCard
            selected={plan === 'free'}
            onClick={() => setPlan('free')}
            title="Save my seat"
            price="Free"
            bullets={['Live webinar access', 'Replay (48h)', 'Action-step summary']}
          />
          <PlanCard
            selected={plan === 'vip'}
            onClick={() => setPlan('vip')}
            title="Upgrade to VIP"
            price={`$${theme.webinar.vipPrice}`}
            bullets={['Everything in free', 'Fillable workbook (PDF)', '7-day replay + live Q&A spot']}
            badge="Most popular"
            highlight
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={status !== 'idle'}
        className={cn(
          'mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-all',
          plan === 'vip'
            ? 'bg-gradient-accent text-white hover:shadow-glow'
            : 'bg-fg-primary text-bg-base hover:opacity-90',
          status !== 'idle' && 'opacity-80',
        )}
      >
        {status === 'submitting' && <Spinner />}
        {status === 'done'
          ? "You're in — redirecting…"
          : plan === 'vip'
            ? `Upgrade to VIP — $${theme.webinar.vipPrice}`
            : 'Save my seat — free'}
        {status === 'idle' && <ArrowRightIcon />}
      </button>

      <p className="mt-3 text-center text-[11px] text-fg-muted">
        No spam. Unsubscribe anytime.{' '}
        <Link href="#" className="underline underline-offset-2 hover:text-fg-secondary">
          Privacy policy
        </Link>
        .
      </p>
    </form>
  );
}

function Field({
  label,
  ...rest
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="text-[12px] font-medium text-fg-secondary">{label}</span>
      <input
        {...rest}
        className="w-full rounded-lg border border-subtle bg-bg-base/40 px-3.5 py-2.5 text-[14px] text-fg-primary placeholder:text-fg-muted transition-colors focus:border-accent/60 focus:outline-none"
      />
    </label>
  );
}

function PlanCard({
  selected,
  onClick,
  title,
  price,
  bullets,
  badge,
  highlight,
}: {
  selected: boolean;
  onClick: () => void;
  title: string;
  price: string;
  bullets: string[];
  badge?: string;
  highlight?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'relative flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition-all',
        selected
          ? highlight
            ? 'border-accent/80 bg-gradient-accent-soft shadow-glow-soft'
            : 'border-fg-primary/80 bg-bg-elevated'
          : 'border-subtle hover:border-subtle-strong bg-bg-base/30',
      )}
    >
      {badge && (
        <span className="absolute -top-2 right-3 rounded-full bg-gradient-accent px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
          {badge}
        </span>
      )}
      <div className="flex w-full items-baseline justify-between">
        <span className="text-[15px] font-semibold text-fg-primary">{title}</span>
        <span className="text-sm font-semibold text-fg-primary">{price}</span>
      </div>
      <ul className="flex flex-col gap-1">
        {bullets.map((b, i) => (
          <li key={i} className="flex items-start gap-1.5 text-[12px] text-fg-secondary">
            <svg viewBox="0 0 16 16" className="mt-[3px] h-3 w-3 shrink-0 text-accent" fill="none">
              <path d="M3 8.5L6 11.5 13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {b}
          </li>
        ))}
      </ul>
      <span
        aria-hidden
        className={cn(
          'absolute right-3 top-3 inline-flex h-4 w-4 items-center justify-center rounded-full border',
          selected ? 'border-accent bg-accent text-white' : 'border-subtle-strong',
        )}
      >
        {selected && (
          <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none">
            <path d="M2 6.5L5 9l5-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
    </button>
  );
}

function Spinner() {
  return (
    <svg className="h-4 w-4 animate-spin" viewBox="0 0 20 20" fill="none" aria-hidden>
      <circle cx="10" cy="10" r="7" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.2" />
      <path d="M17 10a7 7 0 0 0-7-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
