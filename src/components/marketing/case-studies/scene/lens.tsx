"use client";

import { useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { createPortal, useFrame, useThree } from "@react-three/fiber";
import {
  MeshTransmissionMaterial,
  useFBO,
  useGLTF,
} from "@react-three/drei";
import { easing } from "maath";

const LENS_URL = "/work-gallery/lens-transformed.glb";

type LensProps = {
  children: ReactNode;
  damping?: number;
};

export function Lens({ children, damping = 0.15 }: LensProps) {
  const ref = useRef<THREE.Mesh>(null);
  const { nodes } = useGLTF(LENS_URL);
  const lensGeometry = (nodes.Cylinder as THREE.Mesh | undefined)?.geometry;
  const buffer = useFBO();
  const viewport = useThree((state) => state.viewport);
  const [scene] = useState(() => new THREE.Scene());

  useFrame((state, delta) => {
    const lensViewport = state.viewport.getCurrentViewport(state.camera, [
      0, 0, 15,
    ]);
    if (ref.current) {
      easing.damp3(
        ref.current.position,
        [
          (state.pointer.x * lensViewport.width) / 2,
          (state.pointer.y * lensViewport.height) / 2,
          15,
        ],
        damping,
        delta,
      );
    }

    state.gl.setRenderTarget(buffer);
    state.gl.setClearColor("#0f2318");
    state.gl.render(scene, state.camera);
    state.gl.setRenderTarget(null);
  });

  return (
    <>
      {createPortal(children, scene)}
      <mesh scale={[viewport.width, viewport.height, 1]}>
        <planeGeometry />
        <meshBasicMaterial map={buffer.texture} toneMapped={false} />
      </mesh>
      {lensGeometry && (
      <mesh
        ref={ref}
        scale={0.22}
        rotation-x={Math.PI / 2}
        geometry={lensGeometry}
      >
        <MeshTransmissionMaterial
          buffer={buffer.texture}
          ior={1.2}
          thickness={1.5}
          anisotropy={0.1}
          chromaticAberration={0.04}
        />
      </mesh>
      )}
    </>
  );
}

useGLTF.preload(LENS_URL);
