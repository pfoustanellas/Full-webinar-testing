'use client';

import Link from 'next/link';
import { cn } from '@/lib/cn';

type Node = {
  id: string;
  label: string;
  sub?: string;
  href?: string;
  x: number; // center %
  y: number; // top %
  w?: number; // width %
  tone?: 'neutral' | 'accent' | 'success' | 'warning';
};

const NODES: Node[] = [
  { id: 'ads', label: 'Paid ads', sub: 'Meta + YouTube', x: 18, y: 2, w: 22, tone: 'neutral' },
  { id: 'organic', label: 'Organic content', sub: 'Short + long form', x: 62, y: 2, w: 22, tone: 'neutral' },
  { id: 'register', label: 'Registration page', sub: 'Opt-in + VIP upsell', href: '/register/', x: 40, y: 17, w: 26, tone: 'accent' },
  { id: 'email', label: 'Email warmup', sub: '5-email sequence', x: 15, y: 32, w: 22, tone: 'neutral' },
  { id: 'sms', label: 'SMS reminders', sub: 'T-24h, T-1h, live', x: 65, y: 32, w: 22, tone: 'neutral' },
  { id: 'webinar', label: 'Live webinar', sub: 'Value + pitch (75 min)', x: 40, y: 47, w: 26, tone: 'accent' },
  { id: 'qualified', label: 'Qualified lead', sub: 'Apply to book closer', x: 18, y: 63, w: 24, tone: 'success' },
  { id: 'unqualified', label: 'Other leads', sub: 'Nurture + setter call', x: 62, y: 63, w: 24, tone: 'warning' },
  { id: 'book', label: 'Book closer call', sub: '30-min strategy call', href: '/book-call/', x: 18, y: 78, w: 24, tone: 'accent' },
  { id: 'setter', label: 'Setter call', sub: 'Qualify → handoff', href: '/speak-to-team/', x: 62, y: 78, w: 24, tone: 'accent' },
  { id: 'close', label: 'Follow-up → Close', sub: 'Closer runs the sale', x: 40, y: 93, w: 28, tone: 'success' },
];

const EDGES: [string, string][] = [
  ['ads', 'register'],
  ['organic', 'register'],
  ['register', 'email'],
  ['register', 'sms'],
  ['email', 'webinar'],
  ['sms', 'webinar'],
  ['webinar', 'qualified'],
  ['webinar', 'unqualified'],
  ['qualified', 'book'],
  ['unqualified', 'setter'],
  ['setter', 'close'],
  ['book', 'close'],
];

function toneClass(tone: Node['tone']) {
  switch (tone) {
    case 'accent':
      return 'border-accent/50 bg-gradient-accent-soft text-fg-primary';
    case 'success':
      return 'border-success/40 bg-success/10 text-fg-primary';
    case 'warning':
      return 'border-warning/40 bg-warning/10 text-fg-primary';
    default:
      return 'border-subtle-strong bg-bg-card/80 text-fg-primary';
  }
}

export function FunnelDiagram() {
  // The diagram is coordinate-based so edges align with boxes.
  return (
    <div className="relative mx-auto w-full max-w-5xl">
      <div className="relative aspect-[5/4] w-full md:aspect-[7/5]">
        {/* SVG edges behind the boxes */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          <defs>
            <linearGradient id="edgeGrad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.25" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.7" />
            </linearGradient>
            <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill="currentColor" opacity="0.7" />
            </marker>
          </defs>
          <g className="text-accent">
            {EDGES.map(([fromId, toId], i) => {
              const from = NODES.find((n) => n.id === fromId)!;
              const to = NODES.find((n) => n.id === toId)!;
              const fy = from.y + 7;
              const ty = to.y - 0.2;
              const midY = (fy + ty) / 2;
              const d = `M ${from.x} ${fy} C ${from.x} ${midY}, ${to.x} ${midY}, ${to.x} ${ty}`;
              return (
                <path
                  key={i}
                  d={d}
                  stroke="url(#edgeGrad)"
                  strokeWidth="0.3"
                  fill="none"
                  markerEnd="url(#arrow)"
                  vectorEffect="non-scaling-stroke"
                  strokeDasharray="0.4 0.4"
                  style={{ strokeDasharray: '2 2' }}
                />
              );
            })}
          </g>
        </svg>

        {/* Boxes */}
        {NODES.map((n) => (
          <NodeBox key={n.id} node={n} />
        ))}
      </div>

      <p className="mt-6 text-center text-xs text-fg-muted">
        Click any highlighted node to jump to that page.
      </p>
    </div>
  );
}

function NodeBox({ node }: { node: Node }) {
  const content = (
    <div
      className={cn(
        'absolute -translate-x-1/2 rounded-xl border px-3 py-2.5 backdrop-blur-md text-center transition-all duration-200',
        toneClass(node.tone),
        node.href && 'hover:scale-[1.04] hover:shadow-glow-soft cursor-pointer',
      )}
      style={{ left: `${node.x}%`, top: `${node.y}%`, width: `${node.w ?? 24}%` }}
    >
      <div className="text-[11px] font-semibold text-fg-primary md:text-[13px]">{node.label}</div>
      {node.sub && <div className="mt-0.5 text-[10px] text-fg-secondary md:text-[11px]">{node.sub}</div>}
    </div>
  );
  if (node.href) {
    return (
      <Link href={node.href} aria-label={node.label}>
        {content}
      </Link>
    );
  }
  return content;
}
