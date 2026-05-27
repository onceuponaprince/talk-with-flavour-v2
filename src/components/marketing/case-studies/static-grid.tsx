"use client";

/* eslint-disable @next/next/no-img-element -- gallery posters, below fold */

import { useRef, useState } from "react";
import type { CaseStudyTile, MediaSlot } from "./data/types";

type Props = {
  tiles: CaseStudyTile[];
};

export default function StaticGrid({ tiles }: Props) {
  return (
    <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8">
      {tiles.map((tile, index) => (
        <article
          key={tile.id}
          className="rise-in group flex flex-col"
          style={{ animationDelay: `${0.2 + index * 0.12}s` }}
          data-tile-id={tile.id}
        >
          <TileMedia media={tile.media} title={tile.title} />

          <p className="mt-5 text-xs uppercase tracking-[0.12em] text-accent">
            {tile.tag}
          </p>

          <h3 className="mt-3 font-display text-display-md italic text-ink">
            {tile.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            {tile.body}
          </p>
        </article>
      ))}
    </div>
  );
}

function TileMedia({ media, title }: { media: MediaSlot; title: string }) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  if (media.kind === "placeholder") {
    return (
      <div
        className="relative aspect-[4/5] overflow-hidden border border-rule transition-all duration-[400ms] ease-editorial group-hover:border-rule-accent"
        style={{ background: media.gradient }}
        aria-hidden
      >
        <div className="absolute inset-0 bg-gradient-to-t from-near-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.15em] text-ink-muted/60">
          Still pending
        </div>
      </div>
    );
  }

  if (media.kind === "image") {
    return (
      <div className="relative aspect-[4/5] overflow-hidden border border-rule transition-all duration-[400ms] ease-editorial group-hover:border-rule-accent">
        <img
          src={media.src}
          alt={media.alt}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        if (!playing) {
          setPlaying(true);
          requestAnimationFrame(() => videoRef.current?.play().catch(() => {}));
        } else {
          videoRef.current?.pause();
          setPlaying(false);
        }
      }}
      aria-label={playing ? `Pause ${title}` : `Play ${title}`}
      className="relative aspect-[4/5] overflow-hidden border border-rule transition-all duration-[400ms] ease-editorial group-hover:border-rule-accent"
    >
      {playing ? (
        <video
          ref={videoRef}
          src={media.src}
          poster={media.poster}
          muted
          playsInline
          loop
          preload="metadata"
          className="h-full w-full object-cover"
        />
      ) : (
        <img
          src={media.poster}
          alt=""
          aria-hidden
          loading="lazy"
          className="h-full w-full object-cover"
        />
      )}
      {!playing && (
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-rule bg-near-black/40 text-ink">
            <span aria-hidden>▶</span>
          </span>
        </span>
      )}
    </button>
  );
}
