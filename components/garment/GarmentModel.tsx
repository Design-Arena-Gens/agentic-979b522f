"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useGarmentTextures } from "../../lib/textures";
import { computeRunwayState } from "../../lib/runwayTimeline";

export default function GarmentModel() {
  const rootRef = useRef<THREE.Group>(null);
  const torsoRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const hoodRef = useRef<THREE.Mesh>(null);
  const hemFlareRef = useRef<THREE.Mesh>(null);

  const textures = useGarmentTextures();

  const materials = useMemo(() => {
    const shellMaterial = new THREE.MeshPhysicalMaterial({
      map: textures.fieldShell,
      roughness: 0.42,
      metalness: 0.08,
      sheen: 0.38,
      clearcoat: 0.16,
      clearcoatRoughness: 0.58,
      envMapIntensity: 0.75,
      reflectivity: 0.22,
      side: THREE.DoubleSide
    });

    const linerMaterial = new THREE.MeshStandardMaterial({
      map: textures.liner,
      roughness: 0.65,
      metalness: 0.05,
      emissive: new THREE.Color("#0c1118").multiplyScalar(0.24)
    });

    const pantsMaterial = new THREE.MeshPhysicalMaterial({
      map: textures.cargoTwill,
      roughness: 0.58,
      metalness: 0.12,
      sheen: 0.28,
      envMapIntensity: 0.6
    });

    const bootMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#0a0d12"),
      roughness: 0.35,
      metalness: 0.45
    });

    const accentMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#98bfd8"),
      roughness: 0.2,
      metalness: 0.6
    });

    return { shellMaterial, linerMaterial, pantsMaterial, bootMaterial, accentMaterial };
  }, [textures]);

  const geometries = useMemo(() => {
    const coatProfile: THREE.Vector2[] = [];
    const coatHeight = 2.2;

    const profilePoints: [number, number][] = [
      [0.0, -1.1],
      [0.52, -1.12],
      [0.62, -0.98],
      [0.7, -0.48],
      [0.68, 0.3],
      [0.58, 0.68],
      [0.52, 1.1],
      [0.4, 1.12],
      [0.2, 1.08],
      [0.15, 1.05],
      [0.08, 1.0]
    ];

    profilePoints.forEach(([x, y]) => {
      coatProfile.push(new THREE.Vector2(Math.max(0.02, x), y + coatHeight * 0.5 - 0.05));
    });

    const coatGeometry = new THREE.LatheGeometry(coatProfile, 96);

    const linerGeometry = new THREE.CapsuleGeometry(0.34, 1.05, 24, 64);

    const hoodGeometry = new THREE.SphereGeometry(0.56, 64, 48, Math.PI / 2, Math.PI * 0.95, 0.0, Math.PI * 0.78);
    hoodGeometry.applyMatrix4(new THREE.Matrix4().makeTranslation(0, 0.45, -0.02));

    const hoodTrimGeometry = new THREE.TorusGeometry(0.44, 0.04, 32, 64);
    hoodTrimGeometry.applyMatrix4(new THREE.Matrix4().makeRotationX(Math.PI / 2));
    hoodTrimGeometry.applyMatrix4(new THREE.Matrix4().makeTranslation(0, 0.22, 0.45));

    const hemGeometry = new THREE.TorusGeometry(0.72, 0.035, 48, 128);
    hemGeometry.applyMatrix4(new THREE.Matrix4().makeTranslation(0, -0.52, 0));

    const pocketGeometry = new THREE.BoxGeometry(0.48, 0.28, 0.1, 12, 12, 4);
    pocketGeometry.applyMatrix4(new THREE.Matrix4().makeTranslation(0, -0.22, 0.32));

    const chestPanelGeometry = new THREE.BoxGeometry(0.92, 0.26, 0.07, 12, 12, 4);
    chestPanelGeometry.applyMatrix4(new THREE.Matrix4().makeTranslation(0, 0.45, 0.35));

    const armGeometry = new THREE.CylinderGeometry(0.25, 0.24, 1.2, 48, 24, true);
    armGeometry.applyMatrix4(new THREE.Matrix4().makeRotationZ(Math.PI / 2));

    const cuffGeometry = new THREE.TorusGeometry(0.24, 0.03, 24, 64);
    cuffGeometry.applyMatrix4(new THREE.Matrix4().makeRotationX(Math.PI / 2));

    const gloveGeometry = new THREE.CapsuleGeometry(0.13, 0.2, 24, 36);
    gloveGeometry.applyMatrix4(new THREE.Matrix4().makeRotationZ(Math.PI / 2));

    const legUpperGeometry = new THREE.CylinderGeometry(0.28, 0.25, 0.86, 48, 24, true);
    const legLowerGeometry = new THREE.CylinderGeometry(0.26, 0.23, 0.74, 48, 24, true);

    legUpperGeometry.applyMatrix4(new THREE.Matrix4().makeTranslation(0, -0.43, 0));
    legLowerGeometry.applyMatrix4(new THREE.Matrix4().makeTranslation(0, -0.8, 0));

    const kneePadGeometry = new THREE.BoxGeometry(0.36, 0.26, 0.1, 16, 16, 4);
    kneePadGeometry.applyMatrix4(new THREE.Matrix4().makeTranslation(0, -0.62, 0.2));

    const bootShaftGeometry = new THREE.CylinderGeometry(0.27, 0.24, 0.36, 36, 1, true);
    bootShaftGeometry.applyMatrix4(new THREE.Matrix4().makeTranslation(0, -1.15, 0));

    const bootBodyGeometry = new THREE.CapsuleGeometry(0.27, 0.34, 28, 52);
    bootBodyGeometry.applyMatrix4(new THREE.Matrix4().makeRotationX(Math.PI / 2));
    bootBodyGeometry.applyMatrix4(new THREE.Matrix4().makeTranslation(0, -1.31, 0.25));

    const bootSoleGeometry = new THREE.BoxGeometry(0.56, 0.12, 1.05, 20, 6, 16);
    bootSoleGeometry.applyMatrix4(new THREE.Matrix4().makeTranslation(0, -1.4, 0.25));

    const drawCordGeometry = new THREE.TorusGeometry(0.05, 0.007, 16, 64);
    drawCordGeometry.applyMatrix4(new THREE.Matrix4().makeRotationY(Math.PI / 2));
    drawCordGeometry.applyMatrix4(new THREE.Matrix4().makeTranslation(0.18, -0.05, 0.45));

    const faceShieldGeometry = new THREE.CylinderGeometry(0.39, 0.39, 0.05, 48, 1, true, Math.PI / 2.6, Math.PI * 0.75);
    faceShieldGeometry.applyMatrix4(new THREE.Matrix4().makeTranslation(0, 0.18, 0.48));

    const hoodPanelGeometry = new THREE.BoxGeometry(0.32, 0.18, 0.04, 12, 6, 4);
    hoodPanelGeometry.applyMatrix4(new THREE.Matrix4().makeTranslation(0, 0.48, -0.06));

    const seamLineGeometry = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.62, 0.42),
        new THREE.Vector3(0, 0.16, 0.45),
        new THREE.Vector3(0, -0.45, 0.4)
      ]),
      80,
      0.01,
      12,
      false
    );

    return {
      coatGeometry,
      linerGeometry,
      hoodGeometry,
      hoodTrimGeometry,
      hemGeometry,
      pocketGeometry,
      chestPanelGeometry,
      armGeometry,
      cuffGeometry,
      gloveGeometry,
      legUpperGeometry,
      legLowerGeometry,
      kneePadGeometry,
      bootShaftGeometry,
      bootBodyGeometry,
      bootSoleGeometry,
      drawCordGeometry,
      faceShieldGeometry,
      hoodPanelGeometry,
      seamLineGeometry
    };
  }, []);

  useFrame((state, delta) => {
    const runway = computeRunwayState(state.clock.elapsedTime);

    if (!rootRef.current || !torsoRef.current) {
      return;
    }

    rootRef.current.position.set(0, 0.4, runway.z);
    rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, runway.turn, 0.12);

    torsoRef.current.rotation.x = THREE.MathUtils.lerp(torsoRef.current.rotation.x, runway.torsoLean, 0.2);

    const stride = Math.sin(runway.stepPhase) * 0.45;
    const counterStride = Math.sin(runway.stepPhase + Math.PI) * 0.45;
    const swing = Math.sin(runway.swingPhase) * 0.28;
    const counterSwing = Math.sin(runway.swingPhase + Math.PI) * 0.28;

    if (leftLegRef.current && rightLegRef.current) {
      leftLegRef.current.rotation.x = stride;
      rightLegRef.current.rotation.x = counterStride;
      leftLegRef.current.position.z = Math.sin(runway.stepPhase * 0.5) * 0.12;
      rightLegRef.current.position.z = Math.sin(runway.stepPhase * 0.5 + Math.PI) * 0.12;
    }

    if (leftArmRef.current && rightArmRef.current) {
      leftArmRef.current.rotation.x = -counterSwing * 0.9 - 0.1;
      leftArmRef.current.rotation.z = -0.15;
      rightArmRef.current.rotation.x = -swing * 0.9 - 0.1;
      rightArmRef.current.rotation.z = 0.15;
    }

    if (hoodRef.current) {
      hoodRef.current.rotation.y = Math.sin(runway.loopProgress * Math.PI * 2) * 0.08;
    }

    if (hemFlareRef.current) {
      const flare = 1 + Math.abs(Math.sin(runway.stepPhase * 0.5)) * 0.05;
      hemFlareRef.current.scale.setScalar(flare);
    }
  });

  return (
    <group ref={rootRef}>
      <group ref={torsoRef} position={[0, 1.48, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={geometries.linerGeometry}
          material={materials.linerMaterial}
          scale={[1, 1.12, 1.02]}
          position={[0, -0.08, 0]}
        />

        <mesh
          castShadow
          receiveShadow
          geometry={geometries.coatGeometry}
          material={materials.shellMaterial}
          scale={[1, 1.02, 1]}
        />

        <mesh
          ref={hemFlareRef}
          castShadow
          receiveShadow
          geometry={geometries.hemGeometry}
          material={materials.shellMaterial}
        />

        <mesh
          castShadow
          receiveShadow
          geometry={geometries.pocketGeometry}
          material={materials.shellMaterial}
          position={[-0.48, -0.08, 0]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={geometries.pocketGeometry}
          material={materials.shellMaterial}
          position={[0.48, -0.08, 0]}
        />

        <mesh
          castShadow
          receiveShadow
          geometry={geometries.chestPanelGeometry}
          material={materials.shellMaterial}
        />

        <mesh castShadow receiveShadow geometry={geometries.seamLineGeometry} material={materials.accentMaterial} />
        <mesh
          castShadow
          receiveShadow
          geometry={geometries.seamLineGeometry}
          material={materials.accentMaterial}
          rotation={[0, Math.PI, 0]}
        />

        <group position={[0, 0.84, -0.06]}>
          <mesh
            ref={hoodRef}
            castShadow
            receiveShadow
            geometry={geometries.hoodGeometry}
            material={materials.shellMaterial}
          />
          <mesh castShadow receiveShadow geometry={geometries.hoodTrimGeometry} material={materials.accentMaterial} />
          <mesh castShadow receiveShadow geometry={geometries.hoodPanelGeometry} material={materials.shellMaterial} />
          <mesh castShadow receiveShadow geometry={geometries.faceShieldGeometry}>
            <meshPhysicalMaterial
              color="#446d92"
              transparent
              opacity={0.24}
              roughness={0.15}
              metalness={0.05}
              reflectivity={0.65}
              transmission={0.85}
              thickness={0.2}
            />
          </mesh>
          <mesh geometry={geometries.drawCordGeometry} material={materials.accentMaterial} />
          <mesh geometry={geometries.drawCordGeometry} material={materials.accentMaterial} position={[-0.36, 0, 0]} />
        </group>
      </group>

      <group ref={leftArmRef} position={[-0.76, 1.32, 0.12]} rotation={[0, 0, 0.08]}>
        <mesh castShadow receiveShadow geometry={geometries.armGeometry} material={materials.shellMaterial} />
        <mesh
          castShadow
          receiveShadow
          geometry={geometries.cuffGeometry}
          material={materials.accentMaterial}
          position={[0.02, -0.6, 0]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={geometries.gloveGeometry}
          material={materials.linerMaterial}
          position={[0.04, -0.68, 0]}
          rotation={[0, 0, -Math.PI / 2.1]}
        />
      </group>

      <group ref={rightArmRef} position={[0.76, 1.32, 0.12]} rotation={[0, 0, -0.08]}>
        <mesh castShadow receiveShadow geometry={geometries.armGeometry} material={materials.shellMaterial} />
        <mesh
          castShadow
          receiveShadow
          geometry={geometries.cuffGeometry}
          material={materials.accentMaterial}
          position={[-0.02, -0.6, 0]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={geometries.gloveGeometry}
          material={materials.linerMaterial}
          position={[-0.04, -0.68, 0]}
          rotation={[0, 0, Math.PI / 2.1]}
        />
      </group>

      <group ref={leftLegRef} position={[-0.32, 0.82, 0]}>
        <mesh castShadow receiveShadow geometry={geometries.legUpperGeometry} material={materials.pantsMaterial} />
        <mesh castShadow receiveShadow geometry={geometries.legLowerGeometry} material={materials.pantsMaterial} />
        <mesh castShadow receiveShadow geometry={geometries.kneePadGeometry} material={materials.accentMaterial} />
        <mesh castShadow receiveShadow geometry={geometries.bootShaftGeometry} material={materials.pantsMaterial} />
        <mesh castShadow receiveShadow geometry={geometries.bootBodyGeometry} material={materials.bootMaterial} />
        <mesh castShadow receiveShadow geometry={geometries.bootSoleGeometry} material={materials.bootMaterial} />
      </group>

      <group ref={rightLegRef} position={[0.32, 0.82, 0]}>
        <mesh castShadow receiveShadow geometry={geometries.legUpperGeometry} material={materials.pantsMaterial} />
        <mesh castShadow receiveShadow geometry={geometries.legLowerGeometry} material={materials.pantsMaterial} />
        <mesh castShadow receiveShadow geometry={geometries.kneePadGeometry} material={materials.accentMaterial} />
        <mesh castShadow receiveShadow geometry={geometries.bootShaftGeometry} material={materials.pantsMaterial} />
        <mesh castShadow receiveShadow geometry={geometries.bootBodyGeometry} material={materials.bootMaterial} />
        <mesh castShadow receiveShadow geometry={geometries.bootSoleGeometry} material={materials.bootMaterial} />
      </group>

      <mesh position={[0, 2.65, 0.06]} castShadow receiveShadow>
        <sphereGeometry args={[0.34, 48, 48]} />
        <meshStandardMaterial
          color="#0c131b"
          roughness={0.55}
          metalness={0.18}
          emissive="#101620"
          emissiveIntensity={0.16}
        />
      </mesh>
    </group>
  );
}
