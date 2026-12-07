import type { ClimateLens } from "@/types/climate-scenario";

const fraction = (value: number) => value - Math.floor(value);

// Repeatable positions keep a storm continuous while the warming control moves.
const particles = Array.from({ length: 240 }, (_, i) => ({
  x: fraction((i + 1) * 0.754877666),
  y: fraction((i + 1) * 0.569840296),
  depth: fraction((i + 1) * 0.618033989),
}));

export function drawValleyWeather(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  time: number,
  lens: ClimateLens,
  intensity: number,
  pointer: number,
) {
  ctx.clearRect(0, 0, w, h);
  const wind = 0.08 + pointer * 0.12;
  if (lens === "rain") {
    const count = Math.min(
      particles.length,
      Math.ceil(w * (0.12 + intensity * 0.19)),
    );
    for (let i = 0; i < count; i++) {
      const p = particles[i];
      const y =
        fraction(p.y + time * (0.48 + p.depth * 0.62 + intensity * 0.24)) *
          (h + 36) -
        18;
      const x = fraction(p.x - (y * wind) / w + 1) * w;
      const length = 5 + p.depth ** 2 * 17;
      ctx.strokeStyle = `rgba(226,239,243,${0.22 + p.depth * 0.48})`;
      ctx.lineWidth = 0.55 + p.depth * 0.95;
      ctx.beginPath();
      ctx.moveTo(x + length * wind, y - length);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
  } else if (lens === "forest") {
    const count = 3 + Math.round(intensity * 13);
    for (let i = 0; i < count; i++) {
      const p = particles[i];
      const travel = fraction(p.y + time * (0.065 + p.depth * 0.07));
      const x = (p.x * w + travel * w * wind + 15 * Math.sin(time + i)) % w;
      const y = h * (0.24 + p.depth * 0.18 + travel * 0.62);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(time * 1.5 + i);
      ctx.fillStyle = `rgba(123,83,39,${Math.min(1, travel * 10, (1 - travel) * 10) * 0.86})`;
      ctx.beginPath();
      ctx.ellipse(
        0,
        0,
        2 + p.depth * 4,
        0.8 + Math.abs(Math.sin(time + i)),
        0,
        0,
        Math.PI * 2,
      );
      ctx.fill();
      ctx.restore();
    }
  }
}
