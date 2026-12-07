"use client";

import { useEffect, useRef } from "react";
import type { ClimateLens } from "@/types/climate-scenario";
import { drawWeatherHover } from "@/lib/weather-hover";
import { drawValleyWeather } from "@/lib/valley-weather";

export function ValleyWeather({
  lens,
  intensity,
}: {
  lens: ClimateLens;
  intensity: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const intensityRef = useRef(intensity);
  useEffect(() => {
    intensityRef.current = intensity;
  }, [intensity]);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || lens === "signal") return;
    const cursor = { x: 0, y: 0, strength: 0 };
    const stage = canvas.parentElement;
    let frame = 0;
    let width = 0;
    let height = 0;
    let last = 0;
    function resize() {
      width = canvas!.clientWidth;
      height = canvas!.clientHeight;
      const scale = Math.min(devicePixelRatio, 1.5);
      canvas!.width = Math.round(width * scale);
      canvas!.height = Math.round(height * scale);
      ctx!.setTransform(scale, 0, 0, scale, 0, 0);
    }
    const size = new ResizeObserver(resize);
    size.observe(canvas);
    function tick(time: number) {
      frame = requestAnimationFrame(tick);
      if (time - last < 30) return;
      last = time;
      const active = stage?.dataset.pointerActive === "true";
      if (active) {
        cursor.x =
          (width * parseFloat(stage.style.getPropertyValue("--pointer-x"))) /
          100;
        cursor.y =
          (height * parseFloat(stage.style.getPropertyValue("--pointer-y"))) /
          100;
      }
      cursor.strength += ((active ? 1 : 0) - cursor.strength) * 0.24;
      drawValleyWeather(
        ctx!,
        width,
        height,
        time / 1000,
        lens,
        intensityRef.current,
        active ? cursor.x / width : 0.5,
      );
      drawWeatherHover(ctx!, lens, cursor, time / 1000, intensityRef.current);
    }
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
    };
  }, [lens]);
  return (
    <canvas className="valley-weather" ref={canvasRef} aria-hidden="true" />
  );
}
