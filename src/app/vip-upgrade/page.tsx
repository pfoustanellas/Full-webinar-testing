import type { Metadata } from 'next';
import { Section, SectionEyebrow } from '@/components/Section';
import { Testimonial } from '@/components/SocialProof';
import { VipUpgradeForm } from './VipUpgradeForm';
import { theme } from '@/lib/theme';

export const metadata: Metadata = {
  title: `Upgrade to VIP — $${theme.webinar.vipPrice}`,
  description:
    "Grab the workbook, 7-day replay, and a live Q&A seat. One-click upgrade — $" + theme.webinar.vipPrice + '.',
};

const BULLETS = [
  { t: 'The 36-page fillable workbook', d: 'Every framework ready to apply live.' },
  { t: '7-day extended replay access', d: 'Free attendees get 48 hours. You get a full week.' },
  { t: 'Guaranteed live Q&A seat', d: 'We take 5 questions. VIPs are first in line.' },
  { t: 'Our registration-page swipe file', d: '12 high-converting pages, fully dissected.' },
  { t: 'Private VIP-only training recap', d: 'A 10-min debrief covering what we cut from the live.' },
];

export default function VipUpgradePage() {
  return (
    <Section className="relative py-16 md:py-24">
      <div className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-gradient-mesh" />

      <div className="grid gap-12 md:grid-cols-[1.1fr_1fr] md:gap-16">
        <div>
          <SectionEyebrow>One-click upgrade</SectionEyebrow>
          <h1 className="reveal is-visible mt-5 text-display-lg md:text-display-xl">
            Upgrade to <span className="gradient-text">VIP</span> — ${theme.webinar.vipPrice}
          </h1>
          <p className="reveal mt-5 max-w-lg text-base text-fg-secondary md:text-lg">
            VIPs get 2.3x more out of the training on average — because they have the workbook, a Q&A seat, and a week
            to re-watch. Upgrade once and keep everything.
          </p>

          <ul className="reveal mt-8 flex flex-col gap-3">
            {BULLETS.map((b, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-gradient-accent text-white">
                  <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none">
                    <path
                      d="M2 6.5L5 9l5-6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div>
                  <p className="text-[15px] font-medium text-fg-primary">{b.t}</p>
                  <p className="text-sm text-fg-secondary">{b.d}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="reveal mt-10 grid gap-4 sm:grid-cols-2">
            <Testimonial
              quote="I almost skipped the VIP. Bought it on a whim. The workbook alone was worth more than $27 — I filled it in live and booked 3 closer calls that week."
              name="Maya Okonkwo"
              role="Career coach · $62k/mo"
              initials="MO"
            />
            <Testimonial
              quote="Only 5 Q&A slots. I got one. Jordan rewrote my landing-page headline on the call. New version converts at 41% vs 22%."
              name="Ben Rudd"
              role="Fitness consultant"
              initials="BR"
            />
          </div>
        </div>

        <div className="reveal">
          <VipUpgradeForm />
        </div>
      </div>
    </Section>
  );
}
