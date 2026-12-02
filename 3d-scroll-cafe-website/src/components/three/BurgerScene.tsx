"use client";

import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, Sparkles, SpotLight } from "@react-three/drei";
import * as THREE from "three";
import { Burger } from "./Burger";
import { BurgerDrive, smooth } from "./drive";

function Rig({ drive, intro }: { drive: React.RefObject<BurgerDrive>; intro: boolean }) {
  const { camera, size } = useThree();
  const key = useRef<THREE.SpotLight>(null);
  const start = useRef<number | null>(null);

  useFrame((state, dt) => {
    const d = drive.current;
    if (start.current === null) start.current = state.clock.elapsedTime;
    // the opening: black screen, then the spotlight blooms on
    const on = intro ? smooth(0.2, 2.6, state.clock.elapsedTime - start.current) : 1;
    if (key.current) key.current.intensity = 260 * on;

    const portrait = size.width / size.height < 1;
    const fit = portrait ? Math.min(2, 1.15 / (size.width / size.height)) : 1;
    const zHero = THREE.MathUtils.lerp(8.4, 5.8, d.push) * fit;
    const zBuild = THREE.MathUtils.lerp(portrait ? 15 : 13.5, 7.4 * fit, smooth(0.65, 1, d.assemble));
    const z = THREE.MathUtils.lerp(zHero, zBuild, d.explode);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, z, 5, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 1.1 - d.explode * 0.6, 5, dt);
    // hero: aim below the burger so it floats in the upper frame, clear of the headline
    camera.lookAt(0, -0.75 * (1 - d.explode) * (1 - d.push * 0.6) + 0.45 * d.explode * (1 - smooth(0.6, 1, d.assemble)), 0);
  });

  return (
    <>
      <ambientLight intensity={0.06} />
      <spotLight ref={key} position={[0, 7, 1.5]} angle={0.42} penumbra={0.9} intensity={0} color="#ffe2b8" castShadow />
      <pointLight position={[-4, 1.5, -3]} intensity={40} color="#e8611a" />
      <pointLight position={[4.5, 0.5, -2.5]} intensity={34} color="#f5b02e" />
      <pointLight position={[0, -2, 4]} intensity={6} color="#f3e9d7" />
    </>
  );
}

export default function BurgerScene({
  drive,
  intro = false,
  particles = 90,
}: {
  drive: React.RefObject<BurgerDrive>;
  intro?: boolean;
  particles?: number;
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.1, 6.6], fov: 32 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      shadows
    >
      <Rig drive={drive} intro={intro} />
      {/* volumetric cone — the single cinematic spotlight */}
      <SpotLight position={[0, 6.5, 0.6]} angle={0.36} attenuation={8} anglePower={5} distance={11} color="#f7d7a2" opacity={0.22} />
      {/* studio softboxes for reflections only — local, no HDR download */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.2} color="#ffd9a8" position={[0, 5, 2]} scale={[6, 2, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={1.6} color="#e8611a" position={[-5, 1, -2]} scale={[2, 6, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={1.2} color="#f5b02e" position={[5, 1, -1]} scale={[2, 6, 1]} rotation-y={-Math.PI / 2} />
      </Environment>
      <Burger drive={drive} />
      {/* seasoning: dark pepper + golden salt flecks drifting in the beam */}
      <Sparkles count={particles} scale={[6, 5, 4]} size={2.2} speed={0.25} color="#f5b02e" opacity={0.55} noise={0.6} />
      <Sparkles count={Math.round(particles * 0.6)} scale={[7, 6, 4]} size={1.4} speed={0.18} color="#f3e9d7" opacity={0.35} />
    </Canvas>
  );
}
