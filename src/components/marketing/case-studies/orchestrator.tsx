"use client";

import { useFallbackDecision } from "@/lib/use-fallback-decision";
import StaticGrid from "@/components/marketing/case-studies/static-grid";
import Scene from "@/components/marketing/case-studies/scene";
import type { CaseStudyTile } from "@/components/marketing/case-studies/data/types";

type Props = { tiles: CaseStudyTile[] };

export default function CaseStudiesGallery({ tiles }: Props) {
  const decision = useFallbackDecision();

  if (decision === "static") {
    return <StaticGrid tiles={tiles} />;
  }

  return <Scene tiles={tiles} />;
}
