"use client";

import { useThree } from "@react-three/fiber";
import { Image } from "@react-three/drei";
import type { CaseStudyTile } from "../data/types";

const PAGES_PER_TILE = 1;

type Props = { tiles: CaseStudyTile[] };

export default function SceneImages({ tiles }: Props) {
  const { width, height } = useThree((state) => state.viewport);
  const imageTiles = tiles.filter(
    (t): t is CaseStudyTile & { media: { kind: "image"; src: string } } =>
      t.media.kind === "image",
  );

  return (
    <group>
      {imageTiles.map((tile, i) => {
        const yShift = -i * height * PAGES_PER_TILE;
        const x = (i % 2 === 0 ? -1 : 1) * width * 0.22;
        const tileW = Math.min(width * 0.65, 4) * tile.layout.scale[0] * 0.75;
        const tileH = Math.min(height * 0.65, 4) * tile.layout.scale[1] * 0.75;

        return (
          // eslint-disable-next-line jsx-a11y/alt-text -- R3F Image uses url as texture
          <Image
            key={tile.id}
            url={tile.media.src}
            position={[x, yShift, tile.layout.z]}
            scale={[tileW, tileH]}
            toneMapped={false}
          />
        );
      })}
    </group>
  );
}
