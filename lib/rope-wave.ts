import type { NailPoint, RopeWavePoint } from "../types/story-rope";

// Work in distance along the strand so the wavelength stays consistent through
// the horizontal departure, diagonal crossing and turn into the next nail.
export function sampleRopeGuide(
  path: Pick<SVGPathElement, "getTotalLength" | "getPointAtLength">,
): RopeWavePoint[] {
  const length = path.getTotalLength();
  if (length < 1) return [];
  const steps = Math.ceil(length / 8);
  const points = Array.from({ length: steps + 1 }, (_, i) =>
    path.getPointAtLength((i * length) / steps),
  );
  return points.map((point, i) => {
    const before = points[Math.max(0, i - 1)];
    const after = points[Math.min(steps, i + 1)];
    const dx = after.x - before.x;
    const dy = after.y - before.y;
    const size = Math.hypot(dx, dy) || 1;
    return {
      x: point.x,
      y: point.y,
      normalX: -dy / size,
      normalY: dx / size,
      distance: (i * length) / steps,
    };
  });
}

function coords(point: NailPoint) {
  return `${point.x.toFixed(2)} ${point.y.toFixed(2)}`;
}

export function extendingRopePath(
  guide: RopeWavePoint[],
  amplitude: number,
  progress: number,
) {
  if (guide.length < 2) return "";
  const length = guide[guide.length - 1].distance;
  const tip = progress * length;
  const wavelength = length / Math.max(1, Math.round(length / 116));
  const points = guide.map((point) => {
    const distance = point.distance;
    const endDistance = Math.min(distance, length - distance);
    const taper = Math.min(1, Math.max(0, (endDistance - 8) / 25));
    // A small crest travels with the drawing tip and eases into the resting wave.
    const nearTip = Math.max(0, 1 - Math.abs(distance - tip) / 52);
    const ripple = Math.sin(((distance - tip) / 52) * Math.PI) * nearTip ** 2;
    const drawing = Math.min(1, progress * 12, (1 - progress) * 12);
    const bend =
      taper *
      amplitude *
      (Math.sin((2 * Math.PI * distance) / wavelength) +
        0.65 * drawing * ripple);
    return {
      x: point.x + bend * point.normalX,
      y: point.y + bend * point.normalY,
    };
  });
  const commands = [`M ${coords(points[0])}`];
  for (let i = 1; i < points.length - 1; i++) {
    const here = points[i];
    const next = points[i + 1];
    const middle = { x: (here.x + next.x) / 2, y: (here.y + next.y) / 2 };
    commands.push(`Q ${coords(here)} ${coords(middle)}`);
  }
  commands.push(`L ${coords(points[points.length - 1])}`);
  return commands.join(" ");
}
