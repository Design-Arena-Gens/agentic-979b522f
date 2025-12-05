"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { computeRunwayState } from "../lib/runwayTimeline";

const temp = new THREE.Vector3();

export default function RunwayCameraRig() {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(0, 1.7, 0));

  useFrame((state, delta) => {
    const runway = computeRunwayState(state.clock.elapsedTime);
    const pointerInfluence = state.pointer;

    temp.set(pointerInfluence.x * 0.9, 1.85 + pointerInfluence.y * 0.25, runway.z + 6.2);
    camera.position.lerp(temp, 0.08);

    target.current.set(pointerInfluence.x * 0.4, 1.65, runway.z + 0.4);
    camera.lookAt(target.current);
    camera.updateMatrixWorld();
  });

  return null;
}
