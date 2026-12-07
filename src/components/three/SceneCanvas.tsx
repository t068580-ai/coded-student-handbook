"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Hand } from "lucide-react";
import type * as THREE from "three";

/**
 * What the visitor is doing to a scene. One mutable object per canvas, written by DOM listeners
 * and read inside the render loop (so interaction never causes React re-renders).
 */
export type SceneInput = {
  /** Mouse position over the stage, -1..1 on each axis (0 = centre). */
  px: number;
  py: number;
  /** Rotation added by dragging, in radians. Springs back to 0 on release. */
  yaw: number;
  pitch: number;
  vyaw: number;
  dragging: boolean;
  /** Jumps to 1 on a tap/click, then decays to 0. Scenes use it for their "reaction". */
  impulse: number;
  /** 0..1 as the stage scrolls out of view. */
  scroll: number;
};

const SceneInputContext = createContext<React.RefObject<SceneInput> | null>(null);

/** Read the live input inside a scene (`inputRef.current.impulse`, …). Only valid under <SceneCanvas>. */
export function useSceneInput() {
  const inputRef = useContext(SceneInputContext);
  if (!inputRef) throw new Error("useSceneInput must be used inside <SceneCanvas>");
  return inputRef;
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Turns the input into motion of the whole scene: lean toward the cursor, drag to spin, tap to pop, drift on scroll. */
function InputRig({ inputRef, strength, children }: { inputRef: React.RefObject<SceneInput>; strength: number; children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    const g = groupRef.current;
    const s = inputRef.current;
    if (!g) return;
    const dt = Math.min(delta, 0.05);
    s.impulse = s.impulse < 0.002 ? 0 : s.impulse * Math.pow(0.03, dt);
    if (!s.dragging) {
      // a slightly bouncy spring brings a flung scene back to its pose
      s.vyaw += (-16 * s.yaw - 5 * s.vyaw) * dt;
      s.yaw += s.vyaw * dt;
      s.pitch *= Math.pow(0.02, dt);
    }
    const k = 1 - Math.pow(0.0008, dt);
    g.rotation.y += (s.px * strength + s.yaw - g.rotation.y) * k;
    g.rotation.x += (s.py * strength * 0.5 + s.pitch + s.scroll * 0.3 - g.rotation.x) * k;
    g.position.y += (s.scroll * 1.1 - g.position.y) * k;
    g.scale.setScalar(1 + s.impulse * 0.06 - s.scroll * 0.12);
  });
  return (
    <SceneInputContext.Provider value={inputRef}>
      <group ref={groupRef}>{children}</group>
    </SceneInputContext.Provider>
  );
}

/**
 * Shared interactive canvas: leans toward the mouse, can be dragged to spin (touch or mouse), reacts to a tap,
 * drifts as you scroll. Lazy frameloop (pauses off-screen), reduced-motion aware, DPR capped for phones,
 * procedural environment lighting (no network HDR).
 */
export default function SceneCanvas({
  children,
  camera = { position: [0, 0, 7], fov: 40 },
  className = "",
  strength = 0.3,
  hint,
  hintClassName = "flex",
  touchArea,
}: {
  children: React.ReactNode;
  camera?: { position: [number, number, number]; fov: number };
  className?: string;
  /** How far the scene leans toward the cursor. */
  strength?: number;
  /** Short "drag me" label shown until the first interaction. */
  hint?: string;
  /** Display classes for the hint, e.g. "hidden md:flex" where the scene sits behind text on phones. */
  hintClassName?: string;
  /** CSS selector of an ancestor that should also start touch drags (e.g. the whole hero on phones). */
  touchArea?: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<SceneInput>({ px: 0, py: 0, yaw: 0, pitch: 0, vyaw: 0, dragging: false, impulse: 0, scroll: 0 });
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [used, setUsed] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "120px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || reduced) return;
    const s = inputRef.current;
    const area = touchArea ? el.closest<HTMLElement>(touchArea) : null;
    let id = -1;
    let lastX = 0;
    let lastY = 0;
    let lastT = 0;
    let moved = 0;
    let onStage = false;

    const start = (e: PointerEvent, fromStage: boolean) => {
      if (id !== -1 || (e.pointerType === "mouse" && e.button !== 0)) return;
      id = e.pointerId;
      lastX = e.clientX;
      lastY = e.clientY;
      lastT = e.timeStamp;
      moved = 0;
      onStage = fromStage;
      s.dragging = true;
      s.vyaw = 0;
    };
    const downStage = (e: PointerEvent) => start(e, true);
    const downArea = (e: PointerEvent) => {
      // touch only, and never steal a drag that starts in a text field
      if (e.pointerType !== "touch" || (e.target as Element).closest("input, textarea, [contenteditable]")) return;
      start(e, el.contains(e.target as Node));
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        const r = el.getBoundingClientRect();
        s.px = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1.4, 1.4);
        s.py = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1.4, 1.4);
      }
      if (e.pointerId !== id) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const dt = Math.max(1, e.timeStamp - lastT) / 1000;
      moved += Math.abs(dx) + Math.abs(dy);
      s.yaw += dx * 0.009;
      s.pitch = clamp(s.pitch + dy * 0.004, -0.5, 0.5);
      s.vyaw = clamp((dx * 0.009) / dt, -9, 9);
      lastX = e.clientX;
      lastY = e.clientY;
      lastT = e.timeStamp;
    };
    const end = (e: PointerEvent) => {
      if (e.pointerId !== id) return;
      id = -1;
      s.dragging = false;
      if (e.type === "pointerup" && moved < 8 && onStage) s.impulse = 1;
      if (onStage || moved >= 8) setUsed(true);
    };
    const scroll = () => {
      const r = el.getBoundingClientRect();
      s.scroll = clamp(-r.top / Math.max(1, r.height), 0, 1);
    };

    scroll();
    el.addEventListener("pointerdown", downStage);
    area?.addEventListener("pointerdown", downArea);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      el.removeEventListener("pointerdown", downStage);
      area?.removeEventListener("pointerdown", downArea);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
      window.removeEventListener("scroll", scroll);
    };
  }, [reduced, touchArea]);

  return (
    <div
      ref={stageRef}
      data-scene
      data-used={used || undefined}
      className={`absolute inset-0 touch-pan-y touch-pinch-zoom transition-opacity duration-[1200ms] ease-out select-none ${reduced ? "" : "cursor-grab active:cursor-grabbing"} ${ready ? "opacity-100" : "opacity-0"} ${className}`}
      aria-hidden
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={camera}
        frameloop={reduced ? "demand" : visible ? "always" : "never"}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={() => setReady(true)}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[4, 6, 5]} intensity={1.4} color="#e8fffb" />
        <pointLight position={[-5, -3, 2]} intensity={18} color="#14c1ae" distance={14} />
        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={2.2} color="#bffaf2" position={[0, 4, 4]} scale={[8, 2, 1]} />
          <Lightformer form="rect" intensity={1.2} color="#2fdcc8" position={[-6, 0, 2]} scale={[2, 6, 1]} rotation-y={Math.PI / 2} />
          <Lightformer form="circle" intensity={1.6} color="#ffffff" position={[5, 2, -2]} scale={2} />
          <Lightformer form="rect" intensity={0.8} color="#0a2733" position={[0, -5, 0]} scale={[10, 10, 1]} rotation-x={Math.PI / 2} />
        </Environment>
        <InputRig inputRef={inputRef} strength={strength}>
          {children}
        </InputRig>
      </Canvas>
      {hint && !reduced && (
        <p
          className={`pointer-events-none absolute inset-x-0 bottom-[9%] mx-auto ${hintClassName} w-fit items-center gap-1.5 rounded-full border border-white/10 bg-ink-950/60 px-3 py-1 text-[0.78rem] text-teal-100/80 backdrop-blur-sm transition-opacity duration-500 ${used ? "opacity-0" : "opacity-100"}`}
        >
          <Hand className="scene-hint-hand size-3.5" />
          {hint}
        </p>
      )}
    </div>
  );
}
