"use client";

import { useFrame } from "@react-three/fiber";
import { Float, Line, RoundedBox, Sparkles } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import SceneCanvas, { useSceneInput } from "./SceneCanvas";
import { palette, useShieldGeometry } from "./shapes";

const glossy = (color: string, emissive = 0) => (
  <meshPhysicalMaterial color={color} metalness={0.25} roughness={0.22} clearcoat={1} clearcoatRoughness={0.1} emissive={color} emissiveIntensity={emissive} />
);

/* ---------- Week 1: UI pieces assemble into a phone ---------- */
function UiScene() {
  const pieces = useRef<THREE.Group>(null);
  const layout: { pos: [number, number]; size: [number, number]; color: string; glow?: number }[] = [
    { pos: [0, 1.05], size: [1.5, 0.26], color: "#e9fffb" },
    { pos: [0, 0.45], size: [1.5, 0.7], color: palette.sky, glow: 0.35 },
    { pos: [-0.4, -0.25], size: [0.7, 0.45], color: "#1d5566" },
    { pos: [0.4, -0.25], size: [0.7, 0.45], color: "#1d5566" },
    { pos: [0, -0.75], size: [1.1, 0.24], color: palette.teal, glow: 0.6 },
    { pos: [0, -1.22], size: [1.5, 0.2], color: "#e9fffb" },
  ];
  const inputRef = useSceneInput();
  useFrame((state) => {
    if (!pieces.current) return;
    const t = state.clock.elapsedTime;
    const hit = inputRef.current.impulse;
    pieces.current.children.forEach((c, i) => {
      // pieces drift out and snap back into the phone, staggered; a tap throws them all out at once
      const phase = (Math.sin(t * 0.7 - i * 0.55) + 1) / 2; // 0..1
      const out = Math.min(1.5, Math.pow(phase, 3) + hit * 1.3);
      c.position.z = 0.12 + out * (0.9 + i * 0.12);
      c.position.x = layout[i].pos[0] + out * (i % 2 ? 0.35 : -0.35);
      c.rotation.y = out * (i % 2 ? -0.35 : 0.35);
    });
  });
  return (
    <>
      <Float speed={1.2} floatIntensity={0.4} rotationIntensity={0.1}>
        <group rotation={[0.08, -0.45, 0.04]}>
          <RoundedBox args={[1.9, 3.1, 0.16]} radius={0.18} smoothness={6}>
            {glossy("#0c2c38")}
          </RoundedBox>
          <RoundedBox args={[1.72, 2.88, 0.02]} radius={0.12} position={[0, 0, 0.085]}>
            <meshStandardMaterial color="#05161f" />
          </RoundedBox>
          <group ref={pieces}>
            {layout.map((p, i) => (
              <RoundedBox key={i} args={[p.size[0], p.size[1], 0.07]} radius={0.06} position={[p.pos[0], p.pos[1], 0.12]}>
                {glossy(p.color, p.glow ?? 0)}
              </RoundedBox>
            ))}
          </group>
        </group>
      </Float>
      <Sparkles count={50} scale={[8, 5, 4]} size={2} speed={0.3} color={palette.teal} opacity={0.6} />
    </>
  );
}

/* ---------- Week 2: app ⇄ API ⇄ server with travelling packets ---------- */
function Packet({
  curve,
  offset,
  color,
  timeRef,
  reverse = false,
}: {
  curve: THREE.CatmullRomCurve3;
  offset: number;
  color: string;
  timeRef: React.RefObject<number>;
  reverse?: boolean;
}) {
  const m = useRef<THREE.Mesh>(null);
  useFrame(() => {
    if (!m.current) return;
    let u = (timeRef.current * 0.28 + offset) % 1;
    if (reverse) u = 1 - u;
    m.current.position.copy(curve.getPointAt(u));
  });
  return (
    <mesh ref={m}>
      <sphereGeometry args={[0.07, 16, 16]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
}

function ApiScene() {
  const app = new THREE.Vector3(-1.85, -0.15, 0);
  const api = new THREE.Vector3(0, 0.4, 0.3);
  const server = new THREE.Vector3(1.75, -0.15, 0);
  const db = new THREE.Vector3(1.75, -1.45, 0.2);
  const curves = useMemo(
    () => [
      new THREE.CatmullRomCurve3([app, new THREE.Vector3(-1, 0.95, 0.4), api]),
      new THREE.CatmullRomCurve3([api, new THREE.Vector3(1, 0.95, 0.4), server]),
      new THREE.CatmullRomCurve3([server, new THREE.Vector3(2.15, -0.8, 0.3), db]),
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  const spin = useRef<THREE.Mesh>(null);
  const inputRef = useSceneInput();
  const timeRef = useRef(0);
  useFrame((_, delta) => {
    // a tap sends a burst of requests: everything runs faster for a moment
    timeRef.current += Math.min(delta, 0.05) * (1 + inputRef.current.impulse * 6);
    if (spin.current) {
      spin.current.rotation.z = timeRef.current * 0.8;
      spin.current.scale.setScalar(1 + inputRef.current.impulse * 0.25);
    }
  });
  return (
    <>
      {curves.map((c, i) => (
        <Line key={i} points={c.getPoints(40)} color={palette.teal} lineWidth={1.5} transparent opacity={0.45} dashed dashSize={0.12} gapSize={0.08} />
      ))}
      {curves.map((c, i) => (
        <group key={`p${i}`}>
          <Packet curve={c} offset={i * 0.2} color={palette.sky} timeRef={timeRef} />
          <Packet curve={c} offset={i * 0.2 + 0.5} color={palette.teal} timeRef={timeRef} reverse />
        </group>
      ))}
      {/* app: phone */}
      <Float speed={1.5} floatIntensity={0.5}>
        <RoundedBox args={[0.75, 1.35, 0.1]} radius={0.1} position={app} rotation={[0, 0.4, 0]}>
          {glossy("#0c2c38")}
        </RoundedBox>
        <RoundedBox args={[0.6, 0.35, 0.03]} radius={0.04} position={[app.x + 0.03, app.y + 0.25, app.z + 0.07]} rotation={[0, 0.4, 0]}>
          {glossy(palette.sky, 0.4)}
        </RoundedBox>
      </Float>
      {/* API: the waiter ring */}
      <Float speed={2} floatIntensity={0.6}>
        <mesh ref={spin} position={api}>
          <torusGeometry args={[0.45, 0.1, 24, 80]} />
          {glossy(palette.teal, 0.35)}
        </mesh>
        <mesh position={api}>
          <sphereGeometry args={[0.2, 32, 32]} />
          <meshStandardMaterial color="#ffffff" emissive={palette.teal} emissiveIntensity={0.8} />
        </mesh>
      </Float>
      {/* server */}
      <Float speed={1.3} floatIntensity={0.4}>
        {[0.35, 0, -0.35].map((y, i) => (
          <RoundedBox key={i} args={[1, 0.28, 0.7]} radius={0.06} position={[server.x, server.y + y + 0.2, server.z]} rotation={[0, -0.5, 0]}>
            {glossy(i === 0 ? "#1d5566" : "#123c4a", 0)}
          </RoundedBox>
        ))}
      </Float>
      {/* database */}
      <mesh position={db}>
        <cylinderGeometry args={[0.4, 0.4, 0.42, 40]} />
        {glossy(palette.amber, 0.2)}
      </mesh>
      <Sparkles count={60} scale={[9, 5, 4]} size={2} speed={0.3} color={palette.teal} opacity={0.5} />
    </>
  );
}

/* ---------- Week 3: the fridge — stacked data disks + rows lighting up ---------- */
function DataScene() {
  const rows = useRef<THREE.Group>(null);
  const inputRef = useSceneInput();
  const timeRef = useRef(0);
  useFrame((_, delta) => {
    const hit = inputRef.current.impulse;
    timeRef.current += Math.min(delta, 0.05) * (1 + hit * 5);
    const t = timeRef.current;
    rows.current?.children.forEach((c, i) => {
      const mat = (c as THREE.Mesh).material as THREE.MeshStandardMaterial;
      const lit = (Math.sin(t * 1.6 - i * 0.35) + 1) / 2;
      // a tap reads every row at once
      mat.emissiveIntensity = 0.1 + Math.pow(lit, 6) * 1.2 + hit * 0.9;
      c.position.z = hit * 0.35 * Math.sin(i * 1.3 + t * 3);
    });
  });
  const cells = useMemo(() => {
    const out: [number, number][] = [];
    for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) out.push([c, r]);
    return out;
  }, []);
  return (
    <>
      <Float speed={1.2} floatIntensity={0.4} rotationIntensity={0.1}>
        <group position={[-1.1, 0, 0]} rotation={[0.15, 0.5, 0]}>
          {[0.85, 0.1, -0.65].map((y, i) => (
            <group key={i} position={[0, y, 0]}>
              <mesh>
                <cylinderGeometry args={[0.95, 0.95, 0.55, 64]} />
                {glossy(i === 0 ? "#1d5566" : "#123c4a")}
              </mesh>
              <mesh position={[0, 0.28, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.95, 0.025, 12, 96]} />
                <meshStandardMaterial color={palette.teal} emissive={palette.teal} emissiveIntensity={1} />
              </mesh>
            </group>
          ))}
        </group>
      </Float>
      <group ref={rows} position={[1.05, 0, 0]} rotation={[0.1, -0.45, 0]}>
        {cells.map(([c, r], i) => (
          <mesh key={i} position={[(c - 1.5) * 0.42, (2.5 - r) * 0.34, 0]}>
            <boxGeometry args={[0.36, 0.26, 0.12]} />
            <meshStandardMaterial color={c === 0 ? "#0c9e90" : "#e9fffb"} emissive={palette.teal} emissiveIntensity={0.1} roughness={0.4} />
          </mesh>
        ))}
      </group>
      <Sparkles count={50} scale={[9, 5, 4]} size={2} speed={0.25} color={palette.amber} opacity={0.5} />
    </>
  );
}

/* ---------- Week 4: shield + coins + scanning ring ---------- */
function SecurityScene() {
  const shield = useShieldGeometry(1.25);
  const coins = useRef<THREE.Group>(null);
  const scan = useRef<THREE.Mesh>(null);
  const shieldRef = useRef<THREE.Mesh>(null);
  const inputRef = useSceneInput();
  const timeRef = useRef(0);
  useFrame((_, delta) => {
    const hit = inputRef.current.impulse;
    timeRef.current += Math.min(delta, 0.05) * (1 + hit * 4);
    const t = timeRef.current;
    if (coins.current) {
      // a tap throws the coins outward; the shield holds
      coins.current.rotation.y = t * 0.45;
      coins.current.scale.setScalar(1 + hit * 0.35);
      coins.current.children.forEach((c, i) => (c.rotation.x = t * 1.5 + i));
    }
    if (shieldRef.current) (shieldRef.current.material as THREE.MeshPhysicalMaterial).emissiveIntensity = 0.25 + hit * 1.1;
    if (scan.current) {
      scan.current.position.y = Math.sin(t * 0.9) * 1.1;
      const m = scan.current.material as THREE.MeshBasicMaterial;
      m.opacity = 0.25 + (1 - Math.abs(Math.sin(t * 0.9))) * 0.35;
    }
  });
  return (
    <>
      <Float speed={1.3} floatIntensity={0.45} rotationIntensity={0.15}>
        <mesh ref={shieldRef} geometry={shield} rotation={[0, -0.25, 0]}>
          <meshPhysicalMaterial color={palette.teal} metalness={0.45} roughness={0.18} clearcoat={1} emissive={palette.tealDeep} emissiveIntensity={0.25} iridescence={0.5} />
        </mesh>
        {/* padlock */}
        <group position={[0, -0.05, 0.32]} rotation={[0, -0.25, 0]}>
          <RoundedBox args={[0.62, 0.5, 0.2]} radius={0.06}>
            {glossy("#0c2c38")}
          </RoundedBox>
          <mesh position={[0, 0.3, 0]}>
            <torusGeometry args={[0.2, 0.05, 16, 40, Math.PI]} />
            {glossy("#e9fffb")}
          </mesh>
          <mesh position={[0, 0, 0.11]}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshStandardMaterial color={palette.amber} emissive={palette.amber} emissiveIntensity={0.8} />
          </mesh>
        </group>
      </Float>
      <group ref={coins}>
        {Array.from({ length: 6 }, (_, i) => {
          const a = (i / 6) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 2.1, Math.sin(i * 1.7) * 0.5, Math.sin(a) * 2.1]}>
              <cylinderGeometry args={[0.2, 0.2, 0.05, 32]} />
              <meshPhysicalMaterial color={palette.amber} metalness={0.8} roughness={0.25} clearcoat={1} emissive={palette.amber} emissiveIntensity={0.15} />
            </mesh>
          );
        })}
      </group>
      <mesh ref={scan} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.6, 0.012, 8, 120]} />
        <meshBasicMaterial color={palette.teal} transparent opacity={0.5} />
      </mesh>
      <Sparkles count={50} scale={[8, 5, 4]} size={2} speed={0.3} color={palette.rose} opacity={0.5} />
    </>
  );
}

export default function WeekScene({ week, hint }: { week: number; hint?: string }) {
  const Scene = [UiScene, ApiScene, DataScene, SecurityScene][week - 1] ?? UiScene;
  return (
    <SceneCanvas camera={{ position: [0, 0, 6.8], fov: 42 }} hint={hint}>
      <group scale={0.88}>
        <Scene />
      </group>
    </SceneCanvas>
  );
}
