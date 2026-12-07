"use client";

import dynamic from "next/dynamic";

/** Client-only, lazily loaded 3D scenes (Three.js never runs on the server). */
export const Hero3D = dynamic(() => import("./HeroScene"), { ssr: false });
export const Week3D = dynamic(() => import("./WeekScene"), { ssr: false });
