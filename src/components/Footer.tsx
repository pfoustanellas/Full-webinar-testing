import Link from 'next/link';
import { Logo } from './Logo';
import { theme } from '@/lib/theme';

export function Footer() {
  return (
    <footer className="border-t border-subtle bg-bg-base">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex flex-col gap-2">
          <Logo />
          <p className="max-w-md text-xs text-fg-muted">
            This page is a demo. {theme.brand.name} is not affiliated with Facebook, Meta, Google, or YouTube. Results are
            not typical and depend on your offer, audience, and execution.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-fg-secondary">
          <Link href="/" className="hover:text-fg-primary">
            Overview
          </Link>
          <Link href="/register/" className="hover:text-fg-primary">
            Register
          </Link>
          <Link href="/book-call/" className="hover:text-fg-primary">
            Book a call
          </Link>
          <a href="#" className="hover:text-fg-primary">
            Privacy
          </a>
          <a href="#" className="hover:text-fg-primary">
            Terms
          </a>
          <span className="text-fg-muted">© {new Date().getFullYear()} {theme.brand.name}</span>
        </div>
      </div>
    </footer>
  );
}
