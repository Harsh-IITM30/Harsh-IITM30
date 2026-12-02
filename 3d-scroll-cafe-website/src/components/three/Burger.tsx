"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { BurgerDrive, LAYERS, smooth } from "./drive";

/* ---------- procedural geometry (no model download, ~0 KB of assets) ---------- */

const noise = (x: number, y: number, z: number) =>
  Math.sin(x * 3.1 + y * 1.7) * Math.cos(z * 2.3 - x * 1.3) * 0.5 +
  Math.sin(x * 7.3 + z * 5.1 + y * 2.9) * 0.3 +
  Math.sin(x * 17.1 - z * 13.7 + y * 9.3) * 0.2;

function paint(geo: THREE.BufferGeometry, fn: (x: number, y: number, z: number) => THREE.Color) {
  const p = geo.attributes.position;
  const c = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const col = fn(p.getX(i), p.getY(i), p.getZ(i));
    c.set([col.r, col.g, col.b], i * 3);
  }
  geo.setAttribute("color", new THREE.BufferAttribute(c, 3));
  return geo;
}
const C = (h: string) => new THREE.Color(h);
const mix = (a: THREE.Color, b: THREE.Color, t: number) => a.clone().lerp(b, THREE.MathUtils.clamp(t, 0, 1));

const R = 1.05;

function topBun() {
  const pts = [new THREE.Vector2(0, 0), new THREE.Vector2(R * 0.95, 0), new THREE.Vector2(R, 0.08)];
  for (let i = 1; i <= 28; i++) {
    const a = (i / 28) * (Math.PI / 2);
    pts.push(new THREE.Vector2(R * Math.pow(Math.cos(a), 0.55), 0.08 + 0.72 * Math.pow(Math.sin(a), 0.9)));
  }
  const g = new THREE.LatheGeometry(pts, 96);
  const crumb = C("#e3bd82"), gold = C("#b9681f"), toast = C("#6a2c0b");
  return paint(g, (x, y, z) => {
    const h = y / 0.8, n = noise(x * 2, y * 2, z * 2) * 0.08;
    return y < 0.02 ? crumb : h < 0.35 ? mix(gold, crumb, (0.18 - h) * 4 + n) : mix(gold, toast, (h - 0.35) * 1.6 + n);
  });
}

function bottomBun() {
  const pts = [[0, 0], [R * 0.94, 0], [R, 0.06], [R * 1.01, 0.25], [R * 0.97, 0.33], [R * 0.9, 0.355], [0, 0.36]].map(
    ([x, y]) => new THREE.Vector2(x, y),
  );
  const g = new THREE.LatheGeometry(pts, 96);
  const side = C("#c97329"), face = C("#d9a35c");
  return paint(g, (x, y, z) => mix(side, face, (y - 0.3) * 18 + noise(x * 3, y, z * 3) * 0.1));
}

function patty() {
  const g = new THREE.CylinderGeometry(1.08, 1.06, 0.36, 128, 8);
  g.translate(0, 0.18, 0);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const d = noise(x * 2.2, y * 4, z * 2.2);
    p.setXYZ(i, x * (1 + d * 0.035), y + d * 0.03, z * (1 + d * 0.035));
  }
  g.computeVertexNormals();
  const dark = C("#2a1208"), mid = C("#5a2a12"), sear = C("#8a4a22");
  return paint(g, (x, y, z) => {
    const n = noise(x * 6, y * 9, z * 6);
    return n > 0.45 ? dark : mix(mid, n > 0 ? sear : dark, Math.abs(n));
  });
}

function cheese(twist: number) {
  const g = new THREE.PlaneGeometry(2.0, 2.0, 56, 56);
  g.rotateX(-Math.PI / 2);
  g.rotateY(twist);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i);
    const over = Math.max(0, Math.hypot(x, z) - 0.95);
    const s = 1 - over * 0.18;
    p.setXYZ(i, x * s, -Math.pow(over, 1.3) * 0.55 - over * 0.05 + Math.sin(x * 9) * 0.004, z * s);
  }
  g.computeVertexNormals();
  return g;
}

function sauce() {
  const pts = [[0, 0.045], [0.6, 0.042], [0.92, 0.03], [1.0, 0.008], [0.98, 0]].map(([x, y]) => new THREE.Vector2(x, y));
  const g = new THREE.LatheGeometry(pts.reverse(), 96);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), a = Math.atan2(z, x);
    const k = 1 + 0.06 * Math.max(0, Math.sin(a * 7)) * Math.min(1, Math.hypot(x, z));
    p.setXYZ(i, x * k, p.getY(i), z * k);
  }
  g.computeVertexNormals();
  return g;
}

function lettuce() {
  const g = new THREE.RingGeometry(0.02, 1.3, 180, 12);
  g.rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z), a = Math.atan2(z, x);
    const k = 1 + 0.06 * Math.sin(a * 11);
    const y = (Math.sin(a * 11) * 0.07 + Math.sin(a * 27 + 1.3) * 0.03) * Math.pow(r / 1.3, 2);
    p.setXYZ(i, x * k, y + 0.03, z * k);
  }
  g.computeVertexNormals();
  const core = C("#3c7420"), edge = C("#b3dc5a");
  return paint(g, (x, _y, z) => mix(core, edge, Math.hypot(x, z) / 1.35));
}

/* ---------- layer stack: top → bottom, as the brief lists it ---------- */


// base y of each layer in the assembled burger (index matches LAYERS)
const ASSEMBLED = [0.94, 0.9, 0.8, 0.765, 0.755, 0.38, 0.37, 0];
const CENTER = 0.87;
const GAP = 0.82;



export function Burger({ drive }: { drive: React.RefObject<BurgerDrive> }) {
  const geos = useMemo(
    () => ({
      top: topBun(),
      bottom: bottomBun(),
      patty: patty(),
      cheeseA: cheese(0.2),
      cheeseB: cheese(-0.45),
      sauce: sauce(),
      lettuce: lettuce(),
      tomato: (() => {
        const g = new THREE.CylinderGeometry(0.6, 0.6, 0.1, 64);
        g.translate(0, 0.05, 0);
        return g;
      })(),
      drip: new THREE.CapsuleGeometry(0.035, 0.16, 4, 8),
    }),
    [],
  );

  const mats = useMemo(
    () => ({
      bun: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.6, clearcoat: 0.4, clearcoatRoughness: 0.45, sheen: 0.3, sheenColor: C("#ffb067") }),
      patty: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.78, clearcoat: 0.35, clearcoatRoughness: 0.5, bumpScale: 1 }),
      cheese: new THREE.MeshPhysicalMaterial({ color: "#f3a316", roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.2, emissive: "#5a2400", emissiveIntensity: 0.25, side: THREE.DoubleSide, sheen: 0.6, sheenColor: C("#ffd36b") }),
      sauce: new THREE.MeshPhysicalMaterial({ color: "#de5a1a", roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05, side: THREE.DoubleSide }),
      tomato: new THREE.MeshPhysicalMaterial({ color: "#c11f14", roughness: 0.25, clearcoat: 0.9, clearcoatRoughness: 0.1, sheen: 0.5, sheenColor: C("#ff6a50") }),
      tomatoCore: new THREE.MeshPhysicalMaterial({ color: "#e8503a", roughness: 0.2, clearcoat: 1, transparent: true, opacity: 0.85 }),
      lettuce: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.5, clearcoat: 0.5, clearcoatRoughness: 0.2, side: THREE.DoubleSide, sheen: 0.5, sheenColor: C("#e6ff9a") }),
    }),
    [],
  );

  const root = useRef<THREE.Group>(null);
  const layers = useRef<(THREE.Group | null)[]>([]);

  useFrame((state, dt) => {
    const d = drive.current;
    const t = state.clock.elapsedTime;
    if (!root.current) return;
    root.current.rotation.y += dt * (0.18 + d.spin * 0.25);

    layers.current.forEach((g, i) => {
      if (!g) return;
      // pieces land bottom-up: bottom bun first, top bun last
      const order = LAYERS.length - 1 - i;
      const landed = smooth(order / 8, order / 8 + 0.2, d.assemble);
      const apart = d.explode * (1 - landed);
      const target = THREE.MathUtils.lerp(ASSEMBLED[i] - CENTER, (3.5 - i) * GAP - 0.1, apart);
      g.position.y = THREE.MathUtils.damp(g.position.y, target + Math.sin(t * 1.1 + i) * 0.05 * apart, 6, dt);
      g.rotation.z = Math.sin(t * 0.7 + i * 1.7) * 0.09 * apart;
      g.rotation.x = Math.cos(t * 0.6 + i) * 0.07 * apart;
    });
  });

  const L = (i: number) => (el: THREE.Group | null) => {
    layers.current[i] = el;
  };

  return (
    <group ref={root} rotation={[0.08, 0, 0]}>
      <group ref={L(0)}>
        <mesh geometry={geos.top} material={mats.bun} castShadow />
      </group>
      <group ref={L(1)}>
        <mesh geometry={geos.lettuce} material={mats.lettuce} />
      </group>
      <group ref={L(2)}>
        {[[-0.38, 0.12], [0.42, -0.18]].map(([x, z], k) => (
          <group key={k} position={[x, 0, z]}>
            <mesh geometry={geos.tomato} material={mats.tomato} />
            <mesh position={[0, 0.102, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.tomatoCore}>
              <circleGeometry args={[0.42, 32]} />
            </mesh>
          </group>
        ))}
      </group>
      <group ref={L(3)}>
        <mesh geometry={geos.sauce} material={mats.sauce} />
        {[0.4, 2.2, 4.1].map((a, k) => (
          <mesh key={k} geometry={geos.drip} material={mats.sauce} position={[Math.cos(a) * 1.02, -0.08 - k * 0.03, Math.sin(a) * 1.02]} />
        ))}
      </group>
      <group ref={L(4)}>
        <mesh geometry={geos.cheeseA} material={mats.cheese} />
      </group>
      <group ref={L(5)}>
        <mesh geometry={geos.patty} material={mats.patty} castShadow />
      </group>
      <group ref={L(6)}>
        <mesh geometry={geos.cheeseB} material={mats.cheese} />
      </group>
      <group ref={L(7)}>
        <mesh geometry={geos.bottom} material={mats.bun} />
      </group>
    </group>
  );
}
