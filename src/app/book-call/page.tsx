import type { Metadata } from 'next';
import { Section, SectionEyebrow } from '@/components/Section';
import { CalendarEmbed } from '@/components/CalendarEmbed';
import { FAQAccordion } from '@/components/FAQAccordion';

export const metadata: Metadata = {
  title: 'Book your strategy call',
  description:
    'Qualified? Book a 30-minute strategy call with our lead strategist to map out your webinar funnel.',
};

const BLOCKS = [
  {
    title: "What we'll cover",
    body:
      'Your current offer, lead flow, and funnel. We map the gap between where you are and the next $100k/mo — specifically, which 2-3 changes move the number fastest.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <path
          d="M4 5h16M4 12h12M4 19h8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: 'Who this is for',
    body:
      'Coaches, consultants, and course creators doing $30k+/mo who want a fully built, ad-tested webinar funnel that sells $3k-$25k offers.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <circle cx="9" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" />
        <path d="M2 21a7 7 0 0 1 14 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="17" cy="7" r="3" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    title: 'What happens after',
    body:
      "If it's a fit, we send a full proposal (scope, timeline, investment). If it's not, we point you to someone we trust. Either way, you leave with clarity.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <path
          d="M5 12l4 4 10-10"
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
    q: 'Is this a sales call?',
    a: "It's a strategy call — we spend the first 20 minutes mapping your funnel. If we're a fit, we'll talk about working together at the end. If not, you walk with a plan regardless.",
  },
  {
    q: 'How long is the call?',
    a: 'Scheduled for 30 minutes. We run over when it makes sense — usually 45 max. If you need more time, we offer paid deep-dives.',
  },
  {
    q: 'Who will I actually talk to?',
    a: "You'll be on with Jordan or a senior strategist — never a setter, never a commissioned rep. We don't hire people who haven't built a funnel themselves.",
  },
  {
    q: "What if I'm not ready to invest?",
    a: "That's fine. Most of our clients book the call 2-3 months before they actually engage us. The call gives you a roadmap you can execute alone or with us.",
  },
  {
    q: "How much is the average engagement?",
    a: "We quote based on scope, typically $12-$45k for a full build, plus ad management. We'll only propose if we're confident you'll 3x it in the first 90 days.",
  },
];

export default function BookCallPage() {
  return (
    <>
      {/* Hero */}
      <Section className="relative pt-12 md:pt-16">
        <div className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-gradient-mesh" />

        <div className="flex flex-col items-center text-center">
          <SectionEyebrow>Qualified applicant · 30-min call</SectionEyebrow>
          <h1 className="reveal is-visible mt-5 max-w-3xl text-display-lg md:text-display-xl">
            Book your <span className="gradient-text">strategy call</span>
          </h1>
          <p className="reveal mt-5 max-w-2xl text-base text-fg-secondary md:text-lg">
            A focused 30-minute call with our lead strategist. We'll map your offer, lead flow, and funnel, then
            show you the 2-3 highest-leverage changes for the next 90 days.
          </p>
        </div>
      </Section>

      {/* Calendar */}
      <Section className="pt-12 pb-8 md:pt-16">
        <div className="reveal">
          <CalendarEmbed
            durationMinutes={30}
            label="Strategy call · 30 min"
            subtitle="Map your webinar funnel. Leave with a plan."
          />
        </div>
      </Section>

      {/* Trust blocks */}
      <Section className="pt-14">
        <div className="grid gap-4 md:grid-cols-3">
          {BLOCKS.map((b, i) => (
            <div
              key={i}
              className="reveal flex flex-col gap-3 rounded-2xl border border-subtle bg-bg-card/50 p-6 transition-colors hover:border-subtle-strong"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-accent-soft text-accent">
                {b.icon}
              </span>
              <h3 className="text-lg font-semibold text-fg-primary">{b.title}</h3>
              <p className="text-sm leading-relaxed text-fg-secondary">{b.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section className="pt-20 pb-24">
        <div className="grid gap-10 md:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionEyebrow>Before you book</SectionEyebrow>
            <h2 className="mt-3 text-display-md">Common questions</h2>
            <p className="mt-3 max-w-sm text-sm text-fg-secondary">
              If something isn't covered here, hit us on the live — we answer every question.
            </p>
          </div>
          <FAQAccordion items={FAQ} />
        </div>
      </Section>
    </>
  );
}
