export type MediaSlot =
  | { kind: "video"; src: string; poster: string; durationHint?: number }
  | { kind: "image"; src: string; alt: string }
  | { kind: "placeholder"; gradient: string };
