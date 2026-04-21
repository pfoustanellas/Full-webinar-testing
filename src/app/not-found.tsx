import Link from 'next/link';
import { Section } from '@/components/Section';
import { ButtonLink, ArrowRightIcon } from '@/components/Button';

export default function NotFound() {
  return (
    <Section className="grid min-h-[70vh] place-items-center">
      <div className="text-center">
        <p className="text-[11px] uppercase tracking-[0.18em] text-fg-muted">Error 404</p>
        <h1 className="mt-3 text-display-lg">Page not found</h1>
        <p className="mx-auto mt-4 max-w-md text-sm text-fg-secondary md:text-base">
          The page you're looking for doesn't exist in the demo. Head back to the overview to walk the full funnel.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href="/" icon={<ArrowRightIcon />}>
            Back to overview
          </ButtonLink>
          <Link href="/register/" className="text-sm text-fg-secondary hover:text-fg-primary">
            Or register for the webinar →
          </Link>
        </div>
      </div>
    </Section>
  );
}
