import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ScrollReveal } from '@/components/ScrollReveal';
import { theme } from '@/lib/theme';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://webinar-funnel-demo.netlify.app'),
  title: `${theme.brand.name} — ${theme.brand.tagline}`,
  description:
    'A live demo of a done-for-you webinar funnel system — registration, email warmup, webinar, booking, and close.',
  openGraph: {
    title: theme.brand.name,
    description: theme.brand.tagline,
    type: 'website',
    images: [{ url: '/og.svg', width: 1200, height: 630, alt: theme.brand.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: theme.brand.name,
    description: theme.brand.tagline,
    images: ['/og.svg'],
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0f' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-bg-base text-fg-primary antialiased">
        <ThemeProvider>
          <ScrollReveal />
          <Header />
          <main className="min-h-[calc(100vh-80px)]">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
