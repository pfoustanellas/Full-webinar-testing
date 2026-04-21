import type { Metadata } from 'next';
import { Section, SectionEyebrow } from '@/components/Section';
import { CalendarEmbed } from '@/components/CalendarEmbed';

export const metadata: Metadata = {
  title: "Let's see if we're a fit",
  description:
    "A short fit-check with our team. 15 minutes to see if we're the right partner — not a sales call.",
};

const POINTS = [
  {
    title: 'A fit-check, not a pitch',
    body:
      "We'll ask where you are, what you've tried, and what you want. If we can help, we'll introduce you to the strategist. If we can't, we'll say so.",
  },
  {
    title: '15 minutes, no slides',
    body:
      "Structured conversation, not a slide deck. Bring your offer and your current numbers (traffic, conversion, AOV).",
  },
  {
    title: "No sales pressure",
    body:
      "You won't be pitched on this call. If there's a fit, you book directly with the lead strategist after this one.",
  },
];

export default function SpeakToTeamPage() {
  return (
    <>
      {/* Hero */}
      <Section className="relative pt-12 md:pt-16">
        <div className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-gradient-mesh" />

        <div className="flex flex-col items-center text-center">
          <SectionEyebrow>Fit-check · 15 min</SectionEyebrow>
          <h1 className="reveal is-visible mt-5 max-w-3xl text-display-lg md:text-display-xl">
            Let's see if <span className="gradient-text">we're a fit</span>
          </h1>
          <p className="reveal mt-5 max-w-2xl text-base text-fg-secondary md:text-lg">
            This isn't a sales call. It's a short conversation with our team to figure out whether we're the right
            people to build your funnel — and if not, point you somewhere that is.
          </p>
        </div>
      </Section>

      {/* Points */}
      <Section className="pt-14">
        <div className="grid gap-4 md:grid-cols-3">
          {POINTS.map((p, i) => (
            <div
              key={i}
              className="reveal flex flex-col gap-3 rounded-2xl border border-subtle bg-bg-card/50 p-6"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <span className="inline-grid h-7 w-7 place-items-center rounded-full bg-gradient-accent text-xs font-bold text-white">
                {i + 1}
              </span>
              <h3 className="text-lg font-semibold text-fg-primary">{p.title}</h3>
              <p className="text-sm leading-relaxed text-fg-secondary">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Calendar */}
      <Section className="pt-14 pb-10">
        <div className="reveal">
          <CalendarEmbed
            durationMinutes={15}
            label="Fit-check call · 15 min"
            subtitle="A short call with our team to see if we're the right partner."
          />
        </div>
      </Section>

      {/* Footer note */}
      <Section className="pb-24">
        <div className="reveal rounded-2xl border border-subtle bg-bg-card/40 p-6 text-center md:p-8">
          <p className="text-sm text-fg-secondary md:text-[15px]">
            <span className="font-medium text-fg-primary">Heads up —</span> if we're a fit, you'll book directly with
            the lead strategist after this call. No setters in the middle.
          </p>
        </div>
      </Section>
    </>
  );
}
