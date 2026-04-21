'use client';

import { theme } from '@/lib/theme';

function getWebinarDateString() {
  const d = new Date();
  d.setDate(d.getDate() + theme.webinar.daysFromNow);
  d.setHours(theme.webinar.startHourLocal, 0, 0, 0);
  return d;
}

export function AddToCalendar() {
  const d = getWebinarDateString();
  const dateLabel = d.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
  const timeLabel = d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });

  const buttons: { label: string; icon: React.ReactNode }[] = [
    {
      label: 'Google',
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <path d="M21.8 10.2H12v3.6h5.6c-.5 2.5-2.6 3.6-5.6 3.6a5.5 5.5 0 1 1 0-11c1.4 0 2.7.5 3.6 1.3l2.7-2.7A9 9 0 0 0 12 3a9 9 0 1 0 0 18c5.2 0 8.7-3.6 8.7-8.8 0-.6 0-1.3-.1-1.9Z" />
        </svg>
      ),
    },
    {
      label: 'Apple',
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <path d="M16.4 12.3c0-2.8 2.3-4.1 2.4-4.2-1.3-1.9-3.3-2.2-4-2.2-1.7-.2-3.3.9-4.2.9-.9 0-2.2-.9-3.6-.9-1.9 0-3.6 1.1-4.6 2.7-2 3.4-.5 8.6 1.4 11.4 1 1.4 2.1 2.9 3.6 2.9 1.4-.1 2-.9 3.7-.9s2.2.9 3.7.9c1.5 0 2.5-1.4 3.5-2.8 1.1-1.6 1.5-3.2 1.6-3.3-.1-.1-3-1.2-3-4.5ZM13.8 4.2c.8-1 1.4-2.3 1.2-3.7-1.2 0-2.6.8-3.4 1.8-.7.9-1.4 2.3-1.2 3.6 1.3.2 2.6-.7 3.4-1.7Z" />
        </svg>
      ),
    },
    {
      label: 'Outlook',
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <path d="M3 6h13v12H3V6Zm14.5 1h3.5v10h-3.5V7Z" />
          <circle cx="9.5" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-fg-secondary">
        <span className="inline-flex items-center gap-2">
          <svg viewBox="0 0 20 20" className="h-4 w-4 text-fg-muted" fill="none">
            <path
              d="M15 4H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zM7 2v4M13 2v4M3 9h14"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-fg-primary font-medium">{dateLabel}</span>
          <span className="text-fg-muted">·</span>
          <span>{timeLabel}</span>
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {buttons.map((b) => (
          <a
            key={b.label}
            href="#"
            onClick={(e) => e.preventDefault()}
            className="inline-flex items-center gap-2 rounded-lg border border-subtle bg-bg-card/60 px-3.5 py-2 text-sm text-fg-secondary hover:border-subtle-strong hover:text-fg-primary transition-colors"
          >
            {b.icon}
            Add to {b.label}
          </a>
        ))}
      </div>
    </div>
  );
}
