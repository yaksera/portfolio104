"use client";

import { useGLTF, useTexture } from "@react-three/drei";
import * as THREE from "three";

useGLTF.preload("/Soda-can.gltf");

/**
 * Xtreme ships a single product: Classic. The texture map is kept as a lookup so
 * a second variant only needs a new PNG in `/public/labels` and one more entry.
 */
const labelTextures = {
  classic: "/labels/classic.png",
};

export type CanVariant = keyof typeof labelTextures;

const metalMaterial = new THREE.MeshStandardMaterial({
  roughness: 0.34,
  metalness: 0.9,
  color: "#dfe5f6",
});

export type SodaCanProps = {
  variant?: CanVariant;
  scale?: number;
};

export function SodaCan({
  variant = "classic",
  scale = 2,
  ...props
}: SodaCanProps) {
  const { nodes } = useGLTF("/Soda-can.gltf");

  const labels = useTexture(labelTextures);

  // Fixes upside down labels
  labels.classic.flipY = false;

  const label = labels[variant];

  return (
    <group {...props} dispose={null} scale={scale} rotation={[0, -Math.PI, 0]}>
      <mesh
        castShadow
        receiveShadow
        geometry={(nodes.cylinder as THREE.Mesh).geometry}
        material={metalMaterial}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={(nodes.cylinder_1 as THREE.Mesh).geometry}
      >
        <meshStandardMaterial roughness={0.15} metalness={0.7} map={label} />
      </mesh>
      <mesh
        castShadow
        receiveShadow
        geometry={(nodes.Tab as THREE.Mesh).geometry}
        material={metalMaterial}
      />
    </group>
  );
}
