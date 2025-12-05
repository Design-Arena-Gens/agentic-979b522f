"use client";

import { memo, useMemo } from "react";
import { AdditiveBlending, Color, MeshBasicMaterial } from "three";

const Atmosphere = memo(function Atmosphere() {
  const beamMaterial = useMemo(() => {
    const material = new MeshBasicMaterial({
      color: new Color(0x99ccff),
      transparent: true,
      opacity: 0.06,
      blending: AdditiveBlending,
      depthWrite: false
    });
    return material;
  }, []);

  return (
    <group>
      <LightBeam material={beamMaterial} position={[0, 4.5, 6]} />
      <LightBeam material={beamMaterial} position={[-2.5, 4.5, 4]} rotation={[0, 0.2, 0]} />
      <LightBeam material={beamMaterial} position={[2.5, 4.5, 4]} rotation={[0, -0.2, 0]} />
      <LightMist material={beamMaterial} position={[0, 1.8, 0]} />
    </group>
  );
});

function LightBeam({ material, ...props }: any) {
  return (
    <mesh {...props}>
      <coneGeometry args={[2.8, 10, 48, 1, true]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

function LightMist({ material, ...props }: any) {
  return (
    <mesh {...props} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[4.2, 48]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

export default Atmosphere;
