"use client";

/* eslint-disable @next/next/no-img-element -- tiny marquee posters, no LCP risk */

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { marqueeTiles } from "./brand-marquee-tiles";
import type { MediaSlot } from "@/lib/media-types";

type NavigatorWithConnection = Navigator & {
  connection?: { saveData?: boolean };
};

const PHRASE = "Talk with Flavour · ";
const TYPE_REPEATS = 6;
const TILE_REPEATS = 2;

export default function BrandMarquee() {
  const reduced = useReducedMotion();
  const [saveData, setSaveData] = useState(false);

  useEffect(() => {
    const nav = navigator as NavigatorWithConnection;
    setSaveData(nav.connection?.saveData === true);
  }, []);

  const typeAnimate = reduced ? undefined : { x: ["0%", "-50%"] };
  const tilesAnimate = reduced ? undefined : { x: ["0%", "-50%"] };

  return (
    <section
      aria-hidden="true"
      className="relative overflow-hidden border-b border-rule py-20 md:py-28"
    >
      <motion.div
        className="pointer-events-none absolute inset-0 flex items-center whitespace-nowrap font-display italic"
        style={{
          fontSize: "clamp(6rem, 18vw, 16rem)",
          color: "rgb(var(--ink) / 0.06)",
          lineHeight: 1,
        }}
        animate={typeAnimate}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        <span className="flex">
          {Array.from({ length: TYPE_REPEATS }).map((_, i) => (
            <span key={i} className="pr-[0.5em]">
              {PHRASE}
            </span>
          ))}
        </span>
        <span className="flex" aria-hidden>
          {Array.from({ length: TYPE_REPEATS }).map((_, i) => (
            <span key={`d-${i}`} className="pr-[0.5em]">
              {PHRASE}
            </span>
          ))}
        </span>
      </motion.div>

      <motion.div
        className="relative flex items-center gap-6 md:gap-8"
        animate={tilesAnimate}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      >
        <TileRow saveData={saveData} />
        <TileRow saveData={saveData} aria-hidden />
      </motion.div>
    </section>
  );
}

function TileRow({
  saveData,
  "aria-hidden": ariaHidden,
}: {
  saveData: boolean;
  "aria-hidden"?: boolean;
}) {
  return (
    <div
      className="flex shrink-0 items-center gap-6 px-6 md:gap-8"
      aria-hidden={ariaHidden}
    >
      {Array.from({ length: TILE_REPEATS }).flatMap((_, repeat) =>
        marqueeTiles.map((slot, idx) => (
          <MarqueeTile key={`${repeat}-${idx}`} slot={slot} saveData={saveData} />
        )),
      )}
    </div>
  );
}

function MarqueeTile({
  slot,
  saveData,
}: {
  slot: MediaSlot;
  saveData: boolean;
}) {
  const sizeClasses =
    "h-[240px] w-[180px] md:h-[320px] md:w-[240px] shrink-0 overflow-hidden border border-rule";

  if (slot.kind === "placeholder") {
    return (
      <div className={sizeClasses} style={{ background: slot.gradient }} />
    );
  }
  if (slot.kind === "image") {
    return (
      <div className={sizeClasses}>
        <img
          src={slot.src}
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }
  if (saveData) {
    return (
      <div className={sizeClasses}>
        <img
          src={slot.poster}
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }
  return (
    <div className={sizeClasses}>
      <video
        src={slot.src}
        poster={slot.poster}
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        className="h-full w-full object-cover"
      />
    </div>
  );
}
