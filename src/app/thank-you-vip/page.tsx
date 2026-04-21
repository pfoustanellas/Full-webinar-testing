import type { Metadata } from 'next';
import { Section, SectionEyebrow } from '@/components/Section';
import { AddToCalendar } from '@/components/AddToCalendar';
import { VideoGrid } from '@/components/VideoCard';
import { theme } from '@/lib/theme';

export const metadata: Metadata = {
  title: `VIP access unlocked — ${theme.webinar.title}`,
  description:
    "You're in with VIP access. Download the workbook, save the replay link, and confirm your live Q&A seat.",
};

const VIDEOS = [
  { title: 'What to expect on the webinar', duration: '2:04', hue: 260 },
  { title: 'How to show up prepared (VIP edition)', duration: '1:32', hue: 320 },
  { title: 'Who this training is for', duration: '3:10', hue: 280 },
  { title: 'Common questions answered', duration: '4:12', hue: 200 },
  { title: 'How past attendees got results', duration: '5:08', hue: 160 },
  { title: 'How to use the workbook during the live', duration: '2:22', hue: 30 },
];

export default function ThankYouVipPage() {
  return (
    <>
      {/* Hero */}
      <Section className="relative pt-12 md:pt-16">
        <div className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-gradient-mesh" />

        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-gradient-accent-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
              <svg viewBox="0 0 20 20" className="h-3 w-3" fill="currentColor">
                <path d="M10 1.5l2.6 5.3 5.9.85-4.25 4.14 1 5.86L10 14.9l-5.25 2.76 1-5.86L1.5 7.65l5.9-.85L10 1.5z" />
              </svg>
              VIP access
            </span>
            <h1 className="reveal is-visible mt-5 text-display-lg md:text-display-xl">
              You're in — <span className="gradient-text">VIP access unlocked.</span>
            </h1>
            <p className="reveal mt-5 text-base text-fg-secondary md:text-lg">
              You're on the list with full VIP perks. Grab the workbook below, save your replay link,
              and check your inbox for the live Q&A confirmation.
            </p>
          </div>
          <div className="reveal rounded-2xl border border-subtle bg-bg-card/60 p-5 md:min-w-[320px] md:p-6">
            <AddToCalendar />
          </div>
        </div>
      </Section>

      {/* VIP bonuses */}
      <Section className="pt-20">
        <SectionEyebrow>Your VIP bonuses</SectionEyebrow>
        <h2 className="mt-3 text-display-md">Unlocked — ready now</h2>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <BonusCard
            tag="PDF · 36 pages"
            title="The fillable workbook"
            body="Every framework from the training, fill-in-the-blank. Use it live during the Q&A."
            cta="Download workbook"
            icon={
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
                <path
                  d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path d="M14 3v5h5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="M9 13h6M9 17h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            }
          />
          <BonusCard
            tag="7-day access"
            title="Extended replay"
            body="VIPs get 7 days of replay access (vs 48 hours for free attendees). Link goes out 30 min after the training ends."
            cta="Replay unlocks after live"
            icon={
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
                <path d="M10 8l6 4-6 4V8Z" fill="currentColor" />
              </svg>
            }
            disabled
          />
          <BonusCard
            tag="Confirmed"
            title="Live Q&A seat"
            body="You're pre-registered for the 15-min Q&A after the training. Bring your real offer and numbers — we'll work on yours live."
            cta="Seat confirmed"
            icon={
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
                <path
                  d="M17 8A5 5 0 1 0 7 8M12 14v6M9 20h6M4 21h16"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            }
            success
          />
        </div>
      </Section>

      {/* FAQ videos */}
      <Section className="pt-20 pb-24">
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
    </>
  );
}

function BonusCard({
  tag,
  title,
  body,
  cta,
  icon,
  disabled,
  success,
}: {
  tag: string;
  title: string;
  body: string;
  cta: string;
  icon: React.ReactNode;
  disabled?: boolean;
  success?: boolean;
}) {
  return (
    <div className="reveal flex flex-col gap-4 rounded-2xl border border-subtle bg-bg-card/50 p-6">
      <div className="flex items-start justify-between">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-accent-soft text-accent">
          {icon}
        </span>
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-fg-muted">{tag}</span>
      </div>
      <div>
        <h3 className="text-lg font-semibold text-fg-primary">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-fg-secondary">{body}</p>
      </div>
      <button
        disabled={disabled}
        className={`mt-auto inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-all ${
          success
            ? 'border border-success/40 bg-success/10 text-success cursor-default'
            : disabled
              ? 'border border-subtle bg-bg-base/40 text-fg-muted cursor-not-allowed'
              : 'bg-gradient-accent text-white hover:shadow-glow'
        }`}
      >
        {success && (
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none">
            <path
              d="M5 10.5l3.5 3.5L15 7.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
        {cta}
      </button>
    </div>
  );
}
