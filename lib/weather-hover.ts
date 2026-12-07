import type { ClimateLens } from "@/types/climate-scenario";

export type WeatherCursor = { x: number; y: number; strength: number };

// Particles are anchored to the point being explored, separate from ambient weather.
export function drawWeatherHover(
  ctx: CanvasRenderingContext2D,
  lens: ClimateLens,
  cursor: WeatherCursor,
  time: number,
  intensity: number,
) {
  if (cursor.strength < 0.01 || lens === "signal") return;
  ctx.save();
  ctx.translate(cursor.x, cursor.y);
  const count = 8 + Math.round(intensity * 12);
  for (let i = 0; i < count; i++) {
    const phase = (time * 0.55 + i * 0.618) % 1;
    const fade = Math.sin(phase * Math.PI) * cursor.strength;
    ctx.globalAlpha = fade;
    const spread = Math.sin(i * 12.73) * 58;
    if (lens === "rain") {
      ctx.strokeStyle = "#e4f7fd";
      ctx.lineWidth = 1.6 * (1 - phase) + 0.4;
      ctx.beginPath();
      ctx.ellipse(
        spread,
        Math.cos(i * 6.7) * 28,
        1 + phase * 20,
        1 + phase * 5,
        -0.12,
        0,
        Math.PI * 2,
      );
      ctx.stroke();
    } else if (lens === "forest") {
      ctx.save();
      ctx.translate(
        spread * phase * 1.8 + Math.sin(time * 3 + i) * 12,
        -80 * Math.sin(phase * Math.PI) + 60 * phase,
      );
      ctx.rotate(phase * 6 + i);
      ctx.fillStyle = i % 2 ? "#b58540" : "#806c38";
      ctx.beginPath();
      ctx.moveTo(-6, 0);
      ctx.quadraticCurveTo(-2, -5, 6, 0);
      ctx.quadraticCurveTo(0, 5, -6, 0);
      ctx.fill();
      ctx.restore();
    } else {
      const x = spread + Math.sin(time * 2 + i) * 8;
      const y = 24 - phase * 115;
      const plume = ctx.createRadialGradient(x, y, 0, x, y, 16 + phase * 14);
      plume.addColorStop(0, "rgba(247,204,138,.37)");
      plume.addColorStop(1, "rgba(206,156,90,0)");
      ctx.fillStyle = plume;
      ctx.fillRect(x - 31, y - 31, 62, 62);
    }
  }
  ctx.restore();
}
