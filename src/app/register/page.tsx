import type { Metadata } from 'next';
import { Section, SectionEyebrow } from '@/components/Section';
import { CountdownTimer } from '@/components/CountdownTimer';
import { OptInForm } from '@/components/OptInForm';
import { SocialProofLogos } from '@/components/SocialProof';
import { FAQAccordion } from '@/components/FAQAccordion';
import { theme } from '@/lib/theme';

export const metadata: Metadata = {
  title: `Register — ${theme.webinar.title}`,
  description:
    'Join the free live training for coaches, consultants, and agency founders. Save your seat or upgrade to VIP.',
};

const LEARN_ITEMS = [
  {
    title: 'The $100k/mo funnel blueprint',
    body: 'The exact 7-page structure behind our top clients — and why it converts 3-4x better than a VSL.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <path
          d="M4 6h16M4 12h10M4 18h6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: 'The "qualified-only" close system',
    body: 'How we route warm leads to a closer and cold leads to a setter — so your best closer never takes a bad call again.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <path
          d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: 'The ad → offer fit framework',
    body: 'Why most coaches get $80 leads and how to cut that to $14 with offer positioning alone — no ad hacks.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <path
          d="M3 3l7 13 3-6 8 2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const FAQ = [
  {
    q: 'Who is this webinar actually for?',
    a: 'Established coaches, consultants, and course creators doing $30k+/mo who want to scale to $100-200k without stacking more 1:1 calls. If you are pre-revenue, this will be over your head.',
  },
  {
    q: 'How long is it and do I need to be live?',
    a: 'About 75 minutes of pure training plus 15 minutes of Q&A. A replay is available for 48 hours, but the live attendees get the best Q&A and the full workbook.',
  },
  {
    q: `What does the $${theme.webinar.vipPrice} VIP pass include?`,
    a: 'The fillable workbook (PDF), 7-day replay access (vs 48 hours), a guaranteed live Q&A spot, and our swipe file of 12 high-converting registration pages.',
  },
  {
    q: 'Is this going to be a pitch fest?',
    a: 'There is an offer at the end — we make our money when clients want to hire us. But the training stands on its own. If you implement half of what we teach, you will recover the VIP fee 100x.',
  },
  {
    q: 'Will I get on a sales call automatically?',
    a: 'No. After the webinar you decide if you want to apply. Only qualified applicants get on a call with our lead strategist. Everyone else can book a shorter fit-check call first.',
  },
];

export default function RegisterPage() {
  return (
    <>
      {/* Hero + form */}
      <Section className="relative pt-10 md:pt-16">
        <div className="absolute inset-x-0 top-0 -z-10 h-[640px] bg-gradient-mesh" />
        <div className="absolute inset-x-0 top-0 -z-10 h-[640px] bg-grid opacity-60" />

        <div className="grid gap-10 md:grid-cols-[1.1fr_1fr] md:gap-12 md:pt-6">
          <div>
            <SectionEyebrow>Free live training · {new Date().toLocaleString(undefined, { month: 'short', day: 'numeric' })}</SectionEyebrow>
            <h1 className="reveal mt-5 text-display-lg md:text-display-xl">
              {theme.webinar.title.split(' ').slice(0, -2).join(' ')}{' '}
              <span className="gradient-text">{theme.webinar.title.split(' ').slice(-2).join(' ')}</span>
            </h1>
            <p className="reveal mt-5 max-w-xl text-base text-fg-secondary md:text-lg">
              {theme.webinar.subtitle}
            </p>

            <div className="reveal mt-8">
              <p className="mb-3 text-[11px] uppercase tracking-[0.16em] text-fg-muted">Seats close in</p>
              <CountdownTimer />
            </div>

            <div className="reveal mt-10">
              <SocialProofLogos />
            </div>
          </div>

          <div className="reveal">
            <OptInForm />
          </div>
        </div>
      </Section>

      {/* What you'll learn */}
      <Section className="pt-24">
        <div className="flex flex-col items-start gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionEyebrow>On the training</SectionEyebrow>
            <h2 className="mt-3 text-display-md">What you'll walk away with</h2>
          </div>
          <p className="max-w-md text-sm text-fg-secondary">
            Three specific, implementable systems you can apply to your business the week after the call.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {LEARN_ITEMS.map((item, i) => (
            <div
              key={i}
              className="reveal flex flex-col gap-4 rounded-2xl border border-subtle bg-bg-card/50 p-6 transition-colors hover:border-subtle-strong"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-accent-soft text-accent">
                {item.icon}
              </span>
              <h3 className="text-lg font-semibold text-fg-primary">{item.title}</h3>
              <p className="text-sm leading-relaxed text-fg-secondary">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Host */}
      <Section className="pt-24">
        <div className="reveal flex flex-col items-start gap-6 rounded-3xl border border-subtle bg-bg-card/50 p-8 md:flex-row md:items-center md:p-10">
          <div className="inline-grid h-16 w-16 place-items-center rounded-full bg-gradient-accent text-xl font-bold text-white shrink-0">
            {theme.webinar.host
              .split(' ')
              .map((n) => n[0])
              .join('')}
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-fg-muted">Your host</p>
            <h3 className="mt-1 text-xl font-semibold text-fg-primary md:text-2xl">{theme.webinar.host}</h3>
            <p className="mt-2 max-w-2xl text-sm text-fg-secondary md:text-[15px]">
              {theme.webinar.hostRole}. Built funnels for 100+ coaching businesses generating a collective $42M+ in
              recurring high-ticket revenue. On the webinar we're going to open the exact systems running behind the
              scenes — no vague theory, no upsell-bait.
            </p>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="pt-24 pb-24">
        <div className="grid gap-10 md:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionEyebrow>Questions</SectionEyebrow>
            <h2 className="mt-3 text-display-md">Before you register</h2>
            <p className="mt-3 max-w-sm text-sm text-fg-secondary">
              Still unsure? Here are the five things people ask us most before hitting register.
            </p>
          </div>
          <FAQAccordion items={FAQ} />
        </div>
      </Section>
    </>
  );
}
