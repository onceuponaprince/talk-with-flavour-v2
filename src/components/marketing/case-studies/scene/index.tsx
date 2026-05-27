"use client";

import dynamic from "next/dynamic";
import type { CaseStudyTile } from "../data/types";

const LensScrollScene = dynamic(() => import("./lens-scroll-scene"), {
  ssr: false,
  loading: () => <div className="h-[100vh] w-full bg-surface-raised/20" aria-hidden />,
});

type Props = { tiles: CaseStudyTile[] };

export default function Scene({ tiles }: Props) {
  return <LensScrollScene tiles={tiles} />;
}
