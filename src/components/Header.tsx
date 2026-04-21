'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { ButtonLink, ArrowRightIcon } from './Button';
import { cn } from '@/lib/cn';

const NAV = [
  { href: '/', label: 'Overview' },
  { href: '/register/', label: 'Register' },
  { href: '/thank-you/', label: 'Thank you' },
  { href: '/thank-you-vip/', label: 'Thank you (VIP)' },
  { href: '/vip-upgrade/', label: 'VIP upgrade' },
  { href: '/book-call/', label: 'Book call' },
  { href: '/speak-to-team/', label: 'Setter call' },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 4);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  function isActive(href: string) {
    if (href === '/') return pathname === '/';
    return pathname?.startsWith(href.replace(/\/$/, ''));
  }

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled
          ? 'backdrop-blur-xl bg-bg-base/80 border-b border-subtle'
          : 'bg-transparent border-b border-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <Link href="/" className="shrink-0">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'relative rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors',
                isActive(item.href)
                  ? 'text-fg-primary'
                  : 'text-fg-secondary hover:text-fg-primary',
              )}
            >
              {item.label}
              {isActive(item.href) && (
                <span className="absolute inset-x-2 -bottom-[1px] h-[2px] rounded-full bg-gradient-accent" />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <ButtonLink
            href="/register/"
            size="sm"
            className="hidden sm:inline-flex"
            icon={<ArrowRightIcon className="h-3.5 w-3.5" />}
          >
            Save my seat
          </ButtonLink>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-subtle text-fg-secondary md:hidden"
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
              {mobileOpen ? (
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-subtle bg-bg-base/95 backdrop-blur md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-3">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'rounded-lg px-3 py-2 text-sm',
                  isActive(item.href)
                    ? 'bg-bg-card text-fg-primary'
                    : 'text-fg-secondary hover:bg-bg-card hover:text-fg-primary',
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
