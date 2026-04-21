import type { Metadata } from 'next';
import { Section, SectionEyebrow } from '@/components/Section';
import { AddToCalendar } from '@/components/AddToCalendar';
import { VideoGrid } from '@/components/VideoCard';
import { VipBanner } from '@/components/VipBanner';
import { theme } from '@/lib/theme';

export const metadata: Metadata = {
  title: `You're in — ${theme.webinar.title}`,
  description: 'Your seat is saved. Watch the short prep videos below so you get maximum value from the live training.',
};

const VIDEOS = [
  { title: "What to expect on the webinar", duration: '2:04', hue: 260 },
  { title: 'How to show up prepared', duration: '1:32', hue: 320 },
  { title: 'Who this training is for', duration: '3:10', hue: 280 },
  { title: 'Common questions answered', duration: '4:12', hue: 200 },
  { title: 'How past attendees got results', duration: '5:08', hue: 160 },
  { title: 'Bonus: what the VIP pass unlocks', duration: '2:22', hue: 340 },
];

export default function ThankYouPage() {
  return (
    <>
      <VipBanner />

      {/* Hero */}
      <Section className="relative pt-12 md:pt-16">
        <div className="absolute inset-x-0 top-0 -z-10 h-[480px] bg-gradient-mesh" />

        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <SectionEyebrow>Registration confirmed</SectionEyebrow>
            <h1 className="reveal is-visible mt-5 text-display-lg md:text-display-xl">
              You're in — <span className="gradient-text">here's what happens next.</span>
            </h1>
            <p className="reveal mt-5 text-base text-fg-secondary md:text-lg">
              A confirmation email is on the way (check promotions). We'll send SMS reminders at
              T-24h, T-1h, and when we go live.
            </p>
          </div>
          <div className="reveal rounded-2xl border border-subtle bg-bg-card/60 p-5 md:min-w-[320px] md:p-6">
            <AddToCalendar />
          </div>
        </div>
      </Section>

      {/* FAQ videos */}
      <Section className="pt-20">
        <div className="flex flex-col items-start gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionEyebrow>Prep videos</SectionEyebrow>
            <h2 className="mt-3 text-display-md">Watch these before the training</h2>
          </div>
          <p className="max-w-md text-sm text-fg-secondary">
            Six short videos that 3x how much you get out of the live session. Total watch time: about 18 minutes.
          </p>
        </div>

        <div className="mt-10">
          <VideoGrid videos={VIDEOS} />
        </div>
      </Section>

      {/* What's next steps */}
      <Section className="pt-20 pb-24">
        <div className="reveal rounded-3xl border border-subtle bg-bg-card/50 p-8 md:p-10">
          <SectionEyebrow>Next steps</SectionEyebrow>
          <h3 className="mt-3 text-2xl font-semibold md:text-3xl">Three things to do before the training</h3>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            <Step
              n={1}
              title="Whitelist our email"
              body='Add "hello@apexwebinars.co" to contacts so reminders hit your inbox, not promotions.'
            />
            <Step
              n={2}
              title="Block 90 minutes"
              body="The last 15 minutes are Q&A — the highest-leverage part. Don't skip."
            />
            <Step n={3} title="Bring a real offer" body="The training is specific — come with your offer and numbers so you can apply everything live." />
          </ul>
        </div>
      </Section>
    </>
  );
}

function Step({ n, title, body }: { n: number; title: string; body: string }) {
  return (
    <li className="flex flex-col gap-2 rounded-2xl border border-subtle bg-bg-base/40 p-5">
      <span className="inline-grid h-7 w-7 place-items-center rounded-full bg-gradient-accent text-xs font-bold text-white">
        {n}
      </span>
      <h4 className="text-base font-semibold text-fg-primary">{title}</h4>
      <p className="text-sm leading-relaxed text-fg-secondary">{body}</p>
    </li>
  );
}
