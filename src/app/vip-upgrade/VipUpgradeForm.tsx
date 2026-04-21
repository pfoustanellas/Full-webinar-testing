'use client';

import { useState } from 'react';
import { theme } from '@/lib/theme';
import { cn } from '@/lib/cn';

export function VipUpgradeForm() {
  const [status, setStatus] = useState<'idle' | 'processing' | 'done'>('idle');

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status !== 'idle') return;
    setStatus('processing');
    window.setTimeout(() => {
      setStatus('done');
      window.setTimeout(() => {
        window.location.href = '/thank-you-vip/';
      }, 700);
    }, 1100);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-subtle-strong bg-bg-card/70 p-6 shadow-card-dark backdrop-blur md:p-7"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-fg-primary">VIP pass</h3>
          <p className="mt-1 text-xs text-fg-muted">One-time payment · No subscription</p>
        </div>
        <div className="rounded-full border border-accent/40 bg-gradient-accent-soft px-3 py-1 text-sm font-semibold text-accent">
          ${theme.webinar.vipPrice}
        </div>
      </div>

      <div className="mt-5 grid gap-3">
        <Field label="Full name" placeholder="Alex Morgan" autoComplete="name" required />
        <Field label="Email" type="email" defaultValue="you@company.com" disabled note="Pre-filled from your registration" />

        <div>
          <label className="mb-1.5 block text-[12px] font-medium text-fg-secondary">Card details</label>
          <div className="rounded-lg border border-subtle bg-bg-base/40 px-3.5 py-3 text-[14px] text-fg-primary">
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 32 22" className="h-5 w-7" fill="none">
                <rect x="0.5" y="0.5" width="31" height="21" rx="3" stroke="currentColor" className="text-fg-muted" />
                <rect x="4" y="6" width="8" height="4" rx="1" fill="currentColor" className="text-fg-muted/60" />
                <rect x="4" y="13" width="14" height="2" rx="1" fill="currentColor" className="text-fg-muted/40" />
              </svg>
              <span className="flex-1 tracking-[0.18em] text-fg-muted">1234 1234 1234 1234</span>
              <span className="text-fg-muted">MM / YY</span>
              <span className="text-fg-muted">CVC</span>
            </div>
          </div>
          <p className="mt-1.5 text-[11px] text-fg-muted">Demo card field. Wire to Stripe Elements in production.</p>
        </div>

        <div className="mt-2 flex items-center justify-between rounded-xl border border-subtle bg-bg-base/40 px-4 py-3 text-sm">
          <span className="text-fg-secondary">Total due today</span>
          <span className="font-semibold tabular-nums text-fg-primary">${theme.webinar.vipPrice}.00</span>
        </div>
      </div>

      <button
        type="submit"
        disabled={status !== 'idle'}
        className={cn(
          'mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-accent px-6 py-3.5 text-sm font-semibold text-white transition-all hover:shadow-glow',
          status !== 'idle' && 'opacity-80',
        )}
      >
        {status === 'processing' && (
          <svg className="h-4 w-4 animate-spin" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="7" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.2" />
            <path d="M17 10a7 7 0 0 0-7-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        )}
        {status === 'done' ? 'Payment received — redirecting…' : `Upgrade now — $${theme.webinar.vipPrice}`}
      </button>

      <div className="mt-4 flex items-center justify-between text-[11px] text-fg-muted">
        <span className="inline-flex items-center gap-1.5">
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
            <rect x="3" y="7" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
            <path d="M5 7V5a3 3 0 1 1 6 0v2" stroke="currentColor" strokeWidth="1.4" />
          </svg>
          Encrypted · Stripe
        </span>
        <span>30-day satisfaction guarantee</span>
      </div>
    </form>
  );
}

function Field({
  label,
  note,
  ...rest
}: { label: string; note?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="text-[12px] font-medium text-fg-secondary">{label}</span>
      <input
        {...rest}
        className={cn(
          'w-full rounded-lg border border-subtle bg-bg-base/40 px-3.5 py-2.5 text-[14px] text-fg-primary placeholder:text-fg-muted transition-colors focus:border-accent/60 focus:outline-none',
          rest.disabled && 'opacity-70',
        )}
      />
      {note && <span className="text-[11px] text-fg-muted">{note}</span>}
    </label>
  );
}
