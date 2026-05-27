"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Preload, Scroll, ScrollControls } from "@react-three/drei";
import type { CaseStudyTile } from "../data/types";
import { Lens } from "./lens";
import SceneCopy from "./scene-copy";
import SceneImages from "./scene-images";

const PAGES_PER_TILE = 1;

type Props = { tiles: CaseStudyTile[] };

export default function LensScrollScene({ tiles }: Props) {
  const pages = tiles.length * PAGES_PER_TILE + 0.5;

  return (
    <div className="relative h-[100vh] w-full">
      <Canvas
        camera={{ position: [0, 0, 20], fov: 15 }}
        gl={{ antialias: false, powerPreference: "high-performance" }}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <ScrollControls damping={0.2} pages={pages} distance={0.5}>
            <Lens>
              <Scroll>
                <SceneImages tiles={tiles} />
              </Scroll>
              <Scroll html style={{ width: "100%" }}>
                <SceneCopy tiles={tiles} />
              </Scroll>
              <Preload />
            </Lens>
          </ScrollControls>
        </Suspense>
      </Canvas>
    </div>
  );
}
