import type { CaseStudyTile } from "../data/types";

const PAGES_PER_TILE = 1;

type Props = { tiles: CaseStudyTile[] };

export default function SceneCopy({ tiles }: Props) {
  return (
    <>
      {tiles.map((tile, i) => {
        const topVh = i * 100 * PAGES_PER_TILE + 18;
        const alignRight = i % 2 === 0;
        return (
          <div
            key={tile.id}
            style={{
              position: "absolute",
              top: `${topVh}vh`,
              left: alignRight ? "55%" : "5%",
              right: alignRight ? "5%" : "55%",
              maxWidth: "440px",
              pointerEvents: "none",
            }}
            className="font-display"
          >
            <p className="text-[10px] uppercase tracking-[0.18em] text-accent">
              {tile.tag}
            </p>
            <h3 className="mt-2 font-display text-display-md italic text-ink">
              {tile.title}
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-ink-muted">
              {tile.body}
            </p>
          </div>
        );
      })}
    </>
  );
}
