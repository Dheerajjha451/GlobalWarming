"use client";

import type { ReactNode } from "react";
import { Blaze } from "@/components/canvasui/Blaze";
import { Droplets } from "@/components/canvasui/Droplets";
import { Asciify } from "@/components/canvasui/Asciify";
import type { ClimateLens } from "@/types/climate-scenario";

const fill = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
} as const;
const colors = ["#8ba98e", "#f3b17e", "#f9ead5"];

export function ClimateEffects({
  lens,
  intensity,
  enabled,
  children,
}: {
  lens: ClimateLens;
  intensity: number;
  enabled: boolean;
  children: ReactNode;
}) {
  const scene = children;
  if (!enabled || lens === "forest")
    return <div className="climate-effect-scene">{scene}</div>;
  if (lens === "rain")
    return (
      <Droplets
        className="climate-effect-scene"
        style={fill}
        intensity={0.55 + intensity * 0.55}
        speed={0.9}
        refraction={0.35}
        interactive
        tint={[0.32, 0.4, 0.38]}
        tintStrength={0.12}
      >
        {children}
      </Droplets>
    );
  if (lens === "signal")
    return (
      <Asciify
        className="climate-effect-scene"
        style={fill}
        source="page"
        fontFamily="Roboto"
        ambient={0.6}
        opacity={0.75}
        density={0.65}
        colors={colors}
      >
        {scene}
      </Asciify>
    );
  return (
    <Blaze
      className="climate-effect-scene"
      style={fill}
      layer="page"
      height={0.09 + intensity * 0.12}
      intensity={0.13 + intensity * 0.25}
      smoke={0.2}
      sparks={0}
      glow={0.12}
      speed={0.75}
    >
      {scene}
    </Blaze>
  );
}
