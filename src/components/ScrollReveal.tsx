'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/** Auto-adds `is-visible` to any element with class `reveal` once it enters the viewport. Re-runs on route change. */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Small delay so that newly-mounted DOM for the next route is present.
    const t = window.setTimeout(() => {
      const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
      // If an element is already above the fold, reveal immediately.
      if (!('IntersectionObserver' in window)) {
        els.forEach((el) => el.classList.add('is-visible'));
        return;
      }
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
      );
      els.forEach((el) => io.observe(el));
    }, 16);

    return () => window.clearTimeout(t);
  }, [pathname]);

  return null;
}
