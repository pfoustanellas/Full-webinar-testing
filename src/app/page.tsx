import type { Metadata } from 'next';
import Link from 'next/link';
import { Section, SectionEyebrow } from '@/components/Section';
import { FunnelDiagram } from '@/components/FunnelDiagram';
import { ButtonLink, ArrowRightIcon } from '@/components/Button';
import { PageMockup } from '@/components/PageMockup';
import { theme } from '@/lib/theme';

export const metadata: Metadata = {
  title: `${theme.brand.name} — The full webinar funnel system`,
  description:
    'A live walkthrough of every page in the done-for-you webinar funnel: registration, VIP upsell, reminders, booking, and close.',
};

const PAGES = [
  {
    href: '/register/',
    variant: 'register' as const,
    title: '1. Registration page',
    desc: 'Opt-in + $27 VIP upsell. Countdown, social proof, FAQ. Designed to convert cold paid traffic at 28–36%.',
  },
  {
    href: '/thank-you/',
    variant: 'thankyou' as const,
    title: '2. Thank you — Free',
    desc: 'Confirms registration and slashes no-show rates with 6 pre-webinar FAQ videos and a pinned VIP upsell.',
  },
  {
    href: '/thank-you-vip/',
    variant: 'thankyou-vip' as const,
    title: '3. Thank you — VIP',
    desc: 'Delivers the workbook, replay access, and live Q&A confirmation. Same layout, no upsell banner.',
  },
  {
    href: '/vip-upgrade/',
    variant: 'vip' as const,
    title: '4. VIP upgrade',
    desc: 'A clean one-click upgrade path for free opt-ins. Pre-filled email, Stripe card field, single CTA.',
  },
  {
    href: '/book-call/',
    variant: 'book' as const,
    title: '5. Book closer call',
    desc: 'Qualified leads from the webinar land here. Embedded calendar, trust blocks, FAQ accordion.',
  },
  {
    href: '/speak-to-team/',
    variant: 'setter' as const,
    title: '6. Inbound setter call',
    desc: 'Non-qualified leads book a fit-check first. Same calendar, reframed copy: qualification, not sales.',
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <Section className="relative pt-16 md:pt-24">
        <div className="absolute inset-x-0 top-0 -z-10 h-[640px] bg-gradient-mesh" />
        <div className="absolute inset-x-0 top-0 -z-10 h-[640px] bg-grid opacity-60" />

        <div className="flex flex-col items-center text-center">
          <SectionEyebrow>Live sales demo</SectionEyebrow>
          <h1 className="reveal is-visible mt-5 max-w-3xl text-display-lg md:text-display-xl">
            The full <span className="gradient-text">webinar funnel</span> system
          </h1>
          <p className="reveal mt-5 max-w-2xl text-base text-fg-secondary md:text-lg">
            Every page a prospect touches — from the first ad click to the closed deal. Built as a live,
            clickable demo of the exact funnel we install for high-ticket coaches.
          </p>

          <div className="reveal mt-8 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href="/register/" size="lg" icon={<ArrowRightIcon />}>
              Walk the funnel
            </ButtonLink>
            <ButtonLink href="#pages" size="lg" variant="secondary">
              Jump to a page
            </ButtonLink>
          </div>

          <div className="reveal mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-[13px] text-fg-secondary">
            <Stat label="Average opt-in rate" value="32%" />
            <Stat label="Show-up rate" value="48%" />
            <Stat label="Pitch → call booked" value="11%" />
            <Stat label="Call → close" value="22%" />
          </div>
        </div>
      </Section>

      {/* Funnel diagram */}
      <Section className="pt-24 pb-10">
        <div className="flex flex-col items-center text-center">
          <SectionEyebrow>The system</SectionEyebrow>
          <h2 className="reveal mt-4 max-w-2xl text-display-md">From cold click to closed deal</h2>
          <p className="reveal mt-3 max-w-2xl text-sm text-fg-secondary md:text-base">
            Paid ads and organic content drive into a registration page. Email warmup and SMS reminders run in parallel.
            The webinar splits leads into qualified and unqualified paths — both end on the closer call.
          </p>
        </div>

        <div className="reveal mt-12">
          <FunnelDiagram />
        </div>
      </Section>

      {/* Page grid */}
      <Section id="pages" className="pt-16 pb-24">
        <div className="flex flex-col items-start gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionEyebrow>The pages</SectionEyebrow>
            <h2 className="mt-3 text-display-md">Every page in the funnel</h2>
          </div>
          <p className="max-w-lg text-sm text-fg-secondary">
            Each page is fully built and live in this demo. Click through to walk a prospect through
            the experience, end-to-end.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PAGES.map((p, i) => (
            <Link
              key={p.href}
              href={p.href}
              className="reveal group flex flex-col gap-4 rounded-2xl border border-subtle bg-bg-card/50 p-5 transition-all hover:border-subtle-strong hover:bg-bg-card"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <PageMockup variant={p.variant} />
              <div className="flex flex-col gap-1.5">
                <h3 className="text-base font-semibold text-fg-primary">{p.title}</h3>
                <p className="text-[13.5px] leading-relaxed text-fg-secondary">{p.desc}</p>
              </div>
              <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                View page
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* CTA strip */}
      <Section className="pb-28">
        <div className="reveal relative overflow-hidden rounded-3xl border border-subtle-strong bg-bg-card/70 p-8 md:p-14">
          <div aria-hidden className="absolute inset-0 bg-gradient-mesh opacity-80" />
          <div className="relative flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h3 className="text-2xl font-semibold md:text-3xl">Want this built for your offer?</h3>
              <p className="mt-2 text-sm text-fg-secondary md:text-base">
                We'll replicate this exact funnel for your coaching or consulting business — copy, design,
                ads, email, and booking. Fully done-for-you in 14 days.
              </p>
            </div>
            <ButtonLink href="/book-call/" size="lg" icon={<ArrowRightIcon />}>
              Book a strategy call
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-2xl font-semibold tabular-nums text-fg-primary md:text-3xl">{value}</span>
      <span className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-fg-muted">{label}</span>
    </div>
  );
}
