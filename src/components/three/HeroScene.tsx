"use client";

import { useFrame } from "@react-three/fiber";
import { Float, Line, RoundedBox, Sparkles } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
import SceneCanvas, { useSceneInput } from "./SceneCanvas";
import { palette, useShieldGeometry, useSparkleGeometry } from "./shapes";

/** The CODED sparkle. A tap makes it flash, spin up and send out a ring. */
function Crystal() {
  const geo = useSparkleGeometry(0.98, 0.28);
  const inputRef = useSceneInput();
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const spinRef = useRef(0);
  useFrame((state, delta) => {
    const m = meshRef.current;
    if (!m) return;
    const hit = inputRef.current.impulse;
    spinRef.current += Math.min(delta, 0.05) * (0.35 + hit * 7);
    m.rotation.y = spinRef.current;
    m.rotation.z = Math.sin(state.clock.elapsedTime * 0.4) * 0.06;
    m.scale.setScalar(1 + hit * 0.16);
    (m.material as THREE.MeshPhysicalMaterial).emissiveIntensity = 0.25 + hit * 1.4;
    const ring = ringRef.current;
    if (ring) {
      ring.visible = hit > 0.01;
      ring.scale.setScalar(1 + (1 - hit) * 1.7);
      (ring.material as THREE.MeshBasicMaterial).opacity = hit * 0.55;
    }
  });
  return (
    <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.6}>
      <mesh ref={meshRef} geometry={geo}>
        <meshPhysicalMaterial
          color={palette.teal}
          metalness={0.35}
          roughness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.08}
          iridescence={0.7}
          iridescenceIOR={1.4}
          emissive={palette.tealDeep}
          emissiveIntensity={0.25}
          envMapIntensity={1.4}
        />
      </mesh>
      {/* soft inner glow */}
      <mesh scale={1.9}>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshBasicMaterial color={palette.teal} transparent opacity={0.06} depthWrite={false} />
      </mesh>
      {/* shock ring, only visible right after a tap */}
      <mesh ref={ringRef} visible={false}>
        <torusGeometry args={[0.9, 0.012, 8, 96]} />
        <meshBasicMaterial color={palette.teal} transparent opacity={0} depthWrite={false} />
      </mesh>
    </Float>
  );
}

/** Week 1: a UI card */
function UiToken() {
  return (
    <group>
      <RoundedBox args={[0.62, 0.82, 0.08]} radius={0.06} smoothness={4}>
        <meshPhysicalMaterial color="#123c4a" metalness={0.2} roughness={0.25} clearcoat={1} />
      </RoundedBox>
      <RoundedBox args={[0.46, 0.22, 0.03]} radius={0.03} position={[0, 0.18, 0.06]}>
        <meshStandardMaterial color={palette.sky} emissive={palette.sky} emissiveIntensity={0.4} />
      </RoundedBox>
      <RoundedBox args={[0.46, 0.08, 0.03]} radius={0.03} position={[0, -0.06, 0.06]}>
        <meshStandardMaterial color={palette.white} />
      </RoundedBox>
      <RoundedBox args={[0.3, 0.1, 0.03]} radius={0.04} position={[-0.08, -0.24, 0.06]}>
        <meshStandardMaterial color={palette.teal} emissive={palette.teal} emissiveIntensity={0.5} />
      </RoundedBox>
    </group>
  );
}

/** Week 2: a connected node */
function ApiToken() {
  return (
    <group>
      <mesh>
        <torusGeometry args={[0.34, 0.06, 20, 64]} />
        <meshPhysicalMaterial color={palette.teal} metalness={0.6} roughness={0.2} clearcoat={1} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.16, 32, 32]} />
        <meshStandardMaterial color={palette.white} emissive={palette.teal} emissiveIntensity={0.6} />
      </mesh>
      {[0, 1, 2].map((i) => {
        const a = (i / 3) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0]}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshStandardMaterial color={palette.sky} emissive={palette.sky} emissiveIntensity={0.7} />
          </mesh>
        );
      })}
    </group>
  );
}

/** Week 3: the database stack */
function DataToken() {
  return (
    <group>
      {[0.26, 0, -0.26].map((y, i) => (
        <mesh key={i} position={[0, y, 0]}>
          <cylinderGeometry args={[0.34, 0.34, 0.2, 48]} />
          <meshPhysicalMaterial color={i === 0 ? palette.amber : "#1c4a58"} metalness={0.3} roughness={0.25} clearcoat={1} emissive={i === 0 ? palette.amber : "#000"} emissiveIntensity={i === 0 ? 0.25 : 0} />
        </mesh>
      ))}
    </group>
  );
}

/** Week 4: the shield */
function SecurityToken() {
  const geo = useShieldGeometry(0.42);
  return (
    <mesh geometry={geo}>
      <meshPhysicalMaterial color={palette.rose} metalness={0.4} roughness={0.2} clearcoat={1} emissive={palette.rose} emissiveIntensity={0.2} />
    </mesh>
  );
}

/** The four weeks circling the sparkle. Hover one to slow the orbit and grow it; click it to open that week. */
function Orbit({ onHoverWeek, onPickWeek }: { onHoverWeek?: (week: number | null) => void; onPickWeek?: (week: number) => void }) {
  const groupRef = useRef<THREE.Group>(null);
  const inputRef = useSceneInput();
  const phaseRef = useRef(0);
  const hoverRef = useRef(-1);
  const growRef = useRef([1, 1, 1, 1]);
  const tokens = [UiToken, ApiToken, DataToken, SecurityToken];
  const radius = 1.95;

  const hover = (i: number, canvas: EventTarget | null) => {
    hoverRef.current = i;
    if (canvas instanceof HTMLElement) canvas.style.cursor = i === -1 ? "" : "pointer";
    onHoverWeek?.(i === -1 ? null : i + 1);
  };

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;
    const dt = Math.min(delta, 0.05);
    const speed = hoverRef.current === -1 ? 1 + inputRef.current.impulse * 6 : 0.12;
    phaseRef.current += dt * 0.16 * speed;
    g.children.forEach((child, i) => {
      if (i >= tokens.length) return;
      const a = phaseRef.current + (i / tokens.length) * Math.PI * 2;
      child.position.set(Math.cos(a) * radius, Math.sin(a) * radius * 0.32, Math.sin(a) * 1.1);
      child.rotation.y = state.clock.elapsedTime * 0.6 + i;
      growRef.current[i] += ((hoverRef.current === i ? 1.45 : 1) - growRef.current[i]) * (1 - Math.pow(0.001, dt));
      child.scale.setScalar((0.85 + (Math.sin(a) + 1) * 0.12) * growRef.current[i]);
    });
  });

  return (
    <group rotation={[0.18, 0, -0.12]}>
      <group ref={groupRef}>
        {tokens.map((T, i) => (
          <group
            key={i}
            onPointerOver={(e) => {
              e.stopPropagation();
              hover(i, e.nativeEvent.target);
            }}
            onPointerOut={(e) => {
              if (hoverRef.current === i) hover(-1, e.nativeEvent.target);
            }}
            onClick={(e) => {
              e.stopPropagation();
              // tokens drift and their hit areas can overlap: open the one the label is naming
              if (e.delta < 8) onPickWeek?.((hoverRef.current === -1 ? i : hoverRef.current) + 1);
            }}
          >
            <T />
            {/* generous invisible hit area so small tokens are easy to point at */}
            <mesh>
              <sphereGeometry args={[0.52, 12, 12]} />
              <meshBasicMaterial transparent opacity={0} depthWrite={false} />
            </mesh>
          </group>
        ))}
      </group>
      <Line
        points={Array.from({ length: 161 }, (_, i) => {
          const a = (i / 160) * Math.PI * 2;
          return [Math.cos(a) * radius, Math.sin(a) * radius * 0.32, Math.sin(a) * 1.1] as [number, number, number];
        })}
        color={palette.teal}
        lineWidth={1}
        transparent
        opacity={0.35}
      />
    </group>
  );
}

export default function HeroScene({
  hint,
  onHoverWeek,
  onPickWeek,
}: {
  hint?: string;
  onHoverWeek?: (week: number | null) => void;
  onPickWeek?: (week: number) => void;
}) {
  return (
    <SceneCanvas camera={{ position: [0, 0.15, 8.6], fov: 40 }} strength={0.35} hint={hint} hintClassName="hidden md:flex" touchArea="[data-hero]">
      <Crystal />
      <Orbit onHoverWeek={onHoverWeek} onPickWeek={onPickWeek} />
      <Sparkles count={90} scale={[11, 6, 6]} size={2.2} speed={0.35} opacity={0.7} color={palette.teal} />
      <Sparkles count={30} scale={[9, 5, 4]} size={4} speed={0.2} opacity={0.5} color={palette.white} />
    </SceneCanvas>
  );
}
