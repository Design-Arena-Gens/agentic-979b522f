"use client";

import { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, AdaptiveEvents, OrbitControls } from "@react-three/drei";
import dynamic from "next/dynamic";
import Stage from "./Stage";
import GarmentModel from "./garment/GarmentModel";
import StudioLights from "./StudioLights";
import RunwayCameraRig from "./RunwayCameraRig";

const Atmosphere = dynamic(() => import("./effects/Atmosphere"), { ssr: false });

export default function RunwayScene() {
  const dpr = useMemo<[number, number]>(() => [0.85, 1.5], []);

  return (
    <Canvas
      shadows
      dpr={dpr}
      gl={{ antialias: true, toneMappingExposure: 1.05 }}
      camera={{ position: [0.5, 1.9, 9], fov: 35, near: 0.1, far: 80 }}
    >
      <Suspense fallback={null}>
        <color attach="background" args={["#050608"]} />
        <fog attach="fog" args={["#050608", 16, 60]} />
        <AmbientFill />
        <Stage />
        <StudioLights />
        <GarmentModel />
        <RunwayCameraRig />
        <Atmosphere />
        <AdaptiveDpr />
        <AdaptiveEvents />
        <OrbitControls
          enablePan={false}
          enableRotate={false}
          enableZoom={false}
          minPolarAngle={Math.PI / 2.6}
          maxPolarAngle={(Math.PI / 2.6) * 1.02}
        />
      </Suspense>
    </Canvas>
  );
}

function AmbientFill() {
  return (
    <group>
      <ambientLight intensity={0.45} />
      <directionalLight
        castShadow
        position={[6, 12, 6]}
        intensity={0.4}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-radius={2.5}
      />
    </group>
  );
}
