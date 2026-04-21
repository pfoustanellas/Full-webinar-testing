'use client';

import { useState } from 'react';
import { cn } from '@/lib/cn';

export type FAQItem = { q: string; a: string };

export function FAQAccordion({ items, className = '' }: { items: FAQItem[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className={cn('divide-y divide-subtle rounded-2xl border border-subtle bg-bg-card/40', className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left md:px-6 md:py-5"
              aria-expanded={isOpen}
            >
              <span className="text-[15px] font-medium text-fg-primary md:text-base">{item.q}</span>
              <span
                className={cn(
                  'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-subtle text-fg-secondary transition-transform duration-300',
                  isOpen && 'rotate-45 border-accent/60 text-fg-primary',
                )}
                aria-hidden
              >
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
                  <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </span>
            </button>
            <div
              className={cn(
                'grid overflow-hidden px-5 transition-[grid-template-rows,opacity] duration-300 md:px-6',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="min-h-0">
                <p className="pb-5 pr-10 text-sm leading-relaxed text-fg-secondary md:text-[15px]">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
