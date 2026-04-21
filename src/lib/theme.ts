/**
 * Theme tokens. Change these to rebrand the demo for a new client.
 * Most visual changes for a new brand take <10 minutes if you only edit this file.
 */

export const theme = {
  brand: {
    name: 'Apex Webinars',
    tagline: 'Done-for-you webinar funnels for high-ticket coaches',
    logoMark: 'A',
  },

  webinar: {
    title: 'The 7-Figure Coaching Funnel Blueprint',
    subtitle: 'How high-ticket coaches scale to $100k+/mo without burning out on 1:1 sales calls',
    host: 'Jordan Pierce',
    hostRole: 'Founder, Apex Webinars',
    // Days from today to "next webinar". The countdown reads this.
    daysFromNow: 3,
    startHourLocal: 19, // 7pm
    durationMinutes: 75,
    vipPrice: 27,
  },

  colors: {
    // Accent used for CTAs, highlights, gradients. Change to rebrand the color identity.
    accent: {
      primary: '#7C3AED',
      secondary: '#EC4899',
      tertiary: '#6366F1',
    },

    // Tokens used in dark mode. RGB triplets (Tailwind reads them via CSS variables).
    dark: {
      bgBase: '10 10 15',
      bgElevated: '20 20 31',
      bgCard: '26 26 40',
      fgPrimary: '250 250 250',
      fgSecondary: '161 161 170',
      fgMuted: '113 113 122',
      border: '255 255 255',
      borderStrong: '255 255 255',
    },

    light: {
      bgBase: '255 255 255',
      bgElevated: '250 250 250',
      bgCard: '244 244 245',
      fgPrimary: '10 10 15',
      fgSecondary: '82 82 91',
      fgMuted: '113 113 122',
      border: '0 0 0',
      borderStrong: '0 0 0',
    },
  },

  // External embed URLs. Replace per client.
  embeds: {
    calendarBookingUrl: 'https://cal.com/YOUR-HANDLE/strategy-call',
    calendarSetterUrl: 'https://cal.com/YOUR-HANDLE/fit-call',
  },
} as const;

export type Theme = typeof theme;
