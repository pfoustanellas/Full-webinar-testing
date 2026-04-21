'use client';

import { useState } from 'react';
import { Modal } from './Modal';

export type Video = {
  title: string;
  duration: string;
  hue?: number; // 0-360, tints the placeholder thumbnail
};

export function VideoGrid({ videos }: { videos: Video[] }) {
  const [active, setActive] = useState<Video | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((v, i) => (
          <button
            key={i}
            onClick={() => setActive(v)}
            className="group text-left reveal"
            style={{ transitionDelay: `${i * 40}ms` }}
          >
            <div
              className="relative aspect-video overflow-hidden rounded-xl border border-subtle bg-bg-card"
              style={{
                backgroundImage: `radial-gradient(circle at 30% 20%, hsla(${v.hue ?? 270},70%,60%,0.35), transparent 60%), radial-gradient(circle at 80% 80%, hsla(${(v.hue ?? 270) + 40},70%,55%,0.25), transparent 55%)`,
              }}
            >
              <div className="absolute inset-0 grid place-items-center">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 transition-transform duration-300 group-hover:scale-110">
                  <svg viewBox="0 0 20 20" className="h-5 w-5 text-white translate-x-[1px]" fill="currentColor">
                    <path d="M6 4l10 6-10 6V4z" />
                  </svg>
                </span>
              </div>
              <div className="absolute bottom-2 right-2 rounded-md bg-black/70 px-1.5 py-0.5 text-[11px] font-medium text-white tabular-nums">
                {v.duration}
              </div>
            </div>
            <p className="mt-3 text-[15px] font-medium text-fg-primary group-hover:text-accent transition-colors">
              {v.title}
            </p>
          </button>
        ))}
      </div>

      <Modal open={!!active} onClose={() => setActive(null)} title={active?.title}>
        <div className="aspect-video w-full bg-black">
          <div className="flex h-full w-full items-center justify-center">
            <span className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20">
              <svg viewBox="0 0 20 20" className="h-8 w-8 text-white translate-x-[1px]" fill="currentColor">
                <path d="M6 4l10 6-10 6V4z" />
              </svg>
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between px-5 py-4 text-sm text-fg-secondary">
          <span>{active?.duration} • Preview</span>
          <span className="text-fg-muted">Demo video player — not connected</span>
        </div>
      </Modal>
    </>
  );
}
