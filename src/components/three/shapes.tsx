"use client";

import { useMemo } from "react";
import * as THREE from "three";

/** The CODED four-point sparkle as an extruded, bevelled solid. */
export function useSparkleGeometry(size = 1, depth = 0.28) {
  return useMemo(() => {
    const s = size;
    const k = 0.16 * s; // how pinched the waist is
    const shape = new THREE.Shape();
    shape.moveTo(0, s);
    shape.quadraticCurveTo(k, k, s, 0);
    shape.quadraticCurveTo(k, -k, 0, -s);
    shape.quadraticCurveTo(-k, -k, -s, 0);
    shape.quadraticCurveTo(-k, k, 0, s);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.12 * s,
      bevelSize: 0.05 * s,
      bevelSegments: 8,
      curveSegments: 48,
    });
    geo.center();
    return geo;
  }, [size, depth]);
}

/** A simple shield outline, extruded. */
export function useShieldGeometry(size = 1) {
  return useMemo(() => {
    const s = size;
    const shape = new THREE.Shape();
    shape.moveTo(0, s);
    shape.quadraticCurveTo(0.5 * s, 0.82 * s, 0.82 * s, 0.86 * s);
    shape.quadraticCurveTo(0.86 * s, -0.2 * s, 0, -s);
    shape.quadraticCurveTo(-0.86 * s, -0.2 * s, -0.82 * s, 0.86 * s);
    shape.quadraticCurveTo(-0.5 * s, 0.82 * s, 0, s);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.22 * s,
      bevelEnabled: true,
      bevelThickness: 0.08 * s,
      bevelSize: 0.05 * s,
      bevelSegments: 6,
      curveSegments: 32,
    });
    geo.center();
    return geo;
  }, [size]);
}

export const palette = {
  teal: "#2fdcc8",
  tealDeep: "#0c9e90",
  ink: "#0a2733",
  sky: "#6cb8f0",
  amber: "#f1b84c",
  rose: "#f07a8a",
  white: "#e9fffb",
};
