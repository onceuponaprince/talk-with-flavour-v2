import type { MediaSlot } from "@/lib/media-types";

export type { MediaSlot };

export type TileLayout = {
  x: number;
  y: number;
  z: number;
  scale: [number, number];
};

export type CaseStudyTile = {
  id: string;
  tag: string;
  title: string;
  body: string;
  media: MediaSlot;
  layout: TileLayout;
};
