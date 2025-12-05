"use client";

import { memo, useMemo } from "react";
import { MeshProps } from "@react-three/fiber";
import * as THREE from "three";
import { ContactShadows } from "@react-three/drei";

const Stage = memo(function Stage() {
  const runwayMaterial = useMemo(() => {
    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x0d131c),
      roughness: 0.18,
      metalness: 0.08,
      envMapIntensity: 0.6
    });
    return material;
  }, []);

  const floorMaterial = useMemo(() => {
    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x030405),
      roughness: 0.42,
      metalness: 0.05,
      envMapIntensity: 0.4
    });
    return material;
  }, []);

  return (
    <group>
      <mesh
        receiveShadow
        position={[0, -0.02, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={floorMaterial}
      >
        <planeGeometry args={[60, 60, 1, 1]} />
      </mesh>

      <mesh
        receiveShadow
        position={[0, 0, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={runwayMaterial}
      >
        <planeGeometry args={[5.5, 34, 1, 1]} />
      </mesh>

      <RunwayEdge position={[-2.6, 0.01, 0]} />
      <RunwayEdge position={[2.6, 0.01, 0]} />

      <ContactShadows
        position={[0, 0.01, 0]}
        opacity={0.58}
        scale={8}
        blur={2.3}
        far={12}
        resolution={2048}
      />
    </group>
  );
});

const RunwayEdge = memo(function RunwayEdge(props: MeshProps) {
  return (
    <mesh {...props} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[0.18, 34, 1, 1]} />
      <meshStandardMaterial color="#2c3b52" metalness={0.1} roughness={0.3} />
    </mesh>
  );
});

export default Stage;
