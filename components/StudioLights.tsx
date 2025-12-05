"use client";

import { memo, useMemo } from "react";
import { SpotLight } from "@react-three/drei";
import * as THREE from "three";

type LightConfig = {
  position: [number, number, number];
  target: [number, number, number];
  color: string;
  intensity: number;
  angle: number;
  penumbra: number;
  distance: number;
  attenuation: number;
};

const LIGHTS: LightConfig[] = [
  {
    position: [0, 9.5, 12],
    target: [0, 1.6, 0],
    color: "#cbe5ff",
    intensity: 12,
    angle: 0.5,
    penumbra: 0.45,
    distance: 30,
    attenuation: 0.8
  },
  {
    position: [-3.4, 7.5, 4],
    target: [0, 1.7, 1],
    color: "#b0d2ff",
    intensity: 8,
    angle: 0.42,
    penumbra: 0.3,
    distance: 22,
    attenuation: 1
  },
  {
    position: [3.4, 7.5, 4],
    target: [0, 1.7, 1],
    color: "#b0d2ff",
    intensity: 8,
    angle: 0.42,
    penumbra: 0.3,
    distance: 22,
    attenuation: 1
  },
  {
    position: [0, 6.5, -4],
    target: [0, 1.8, -1],
    color: "#f4d8ff",
    intensity: 6,
    angle: 0.46,
    penumbra: 0.25,
    distance: 18,
    attenuation: 1
  }
];

const StudioLights = memo(function StudioLights() {
  return (
    <group>
      {LIGHTS.map((config, index) => (
        <SpotlightWithTarget key={index} {...config} />
      ))}
    </group>
  );
});

function SpotlightWithTarget({ position, target, ...rest }: LightConfig) {
  const targetObject = useMemo(() => {
    const obj = new THREE.Object3D();
    obj.position.set(...target);
    return obj;
  }, [target]);

  return (
    <group>
      <primitive object={targetObject} />
      <SpotLight castShadow position={position} target={targetObject} {...rest} />
    </group>
  );
}

export default StudioLights;
