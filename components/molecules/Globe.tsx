"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { GlobeBoundary } from "@/components/atoms/GlobeBoundary";

const Globe3D = dynamic(
  () => import("@/components/ui/3d-globe").then((module) => module.Globe3D),
  { ssr: false, loading: () => <div className="globe-fallback" /> },
);
const config = {
  textureUrl: "/images/earth-map.jpg",
  bumpMapUrl: "/images/earth-bump.png",
  showAtmosphere: true,
  atmosphereColor: "#7aa98b",
  atmosphereIntensity: 0.6,
  atmosphereBlur: 2,
  bumpScale: 1.5,
  autoRotateSpeed: 0.35,
  enableZoom: false,
  enablePan: false,
};

export function Globe() {
  const [webgl, setWebgl] = useState(false);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => {
    requestAnimationFrame(() => setReady(true));
  }, []);
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;
    try {
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (context) {
        requestAnimationFrame(() => setWebgl(true));
        context.getExtension("WEBGL_lose_context")?.loseContext();
      }
    } catch {
      /* The static globe remains available. */
    }
  }, []);
  return (
    <div className="globe-scene">
      <div className="globe-orbit" aria-hidden="true" />
      <div className="globe-shell">
        <div
          className={`globe-fallback ${ready ? "globe-fallback-hidden" : ""}`}
        />
        {webgl && (
          <GlobeBoundary>
            <Globe3D
              className="climate-globe"
              config={config}
              onReady={onReady}
            />
          </GlobeBoundary>
        )}
      </div>
      <div className="globe-data">
        <span>GLOBAL TEMPERATURE · 2025</span>
        <strong>
          +1.43<small>°C</small>
        </strong>
        <p>above the 1850–1900 average</p>
        <a
          href="https://wmo.int/publication-series/state-of-global-climate/state-of-global-climate-2025"
          target="_blank"
          rel="noreferrer"
        >
          WMO annual assessment ↗
        </a>
      </div>
      <div className="globe-co2">
        <span>ATMOSPHERIC CO₂</span>
        <strong>
          425.62 <small>ppm</small>
        </strong>
        <p>2025 global mean · NOAA</p>
      </div>
    </div>
  );
}
