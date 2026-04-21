import Link from 'next/link';
import { ArrowRightIcon } from './Button';
import { theme } from '@/lib/theme';

export function VipBanner() {
  return (
    <div className="sticky top-16 z-40 border-y border-subtle bg-gradient-accent-soft backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 px-5 py-2.5 text-center sm:flex-row sm:justify-center sm:gap-4 md:px-8">
        <span className="text-[13px] text-fg-primary">
          <span className="mr-2 inline-flex items-center gap-1 rounded-full bg-accent/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-accent">
            Still available
          </span>
          Want the workbook, 7-day replay, and a live Q&A seat? The VIP pass is ${theme.webinar.vipPrice}.
        </span>
        <Link
          href="/vip-upgrade/"
          className="inline-flex items-center gap-1 text-[13px] font-semibold text-fg-primary hover:text-accent"
        >
          Upgrade to VIP <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
