'use client';

import { useTheme } from './ThemeProvider';

export function ThemeToggle() {
  const { mode, toggle } = useTheme();
  const isDark = mode === 'dark';
  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-subtle text-fg-secondary hover:text-fg-primary hover:border-subtle-strong hover:bg-bg-card transition-colors"
    >
      {isDark ? (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
          <circle cx="10" cy="10" r="3.5" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M10 2v1.5M10 16.5V18M18 10h-1.5M3.5 10H2M15.65 4.35l-1.06 1.06M5.41 14.59l-1.06 1.06M15.65 15.65l-1.06-1.06M5.41 5.41L4.35 4.35"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
          <path
            d="M16 11.5A7 7 0 1 1 8.5 4a5.5 5.5 0 0 0 7.5 7.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
}
