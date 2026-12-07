import type { PointerSample } from "./smooth-pointer";

export function paintClimatePointer(
  surface: Pick<HTMLElement, "dataset" | "style">,
  sample: PointerSample,
) {
  const percent = (value: number) =>
    `${Math.round(Math.max(0, Math.min(1, value)) * 10000) / 100}%`;
  surface.style.setProperty("--pointer-x", percent(sample.x / sample.width));
  surface.style.setProperty("--pointer-y", percent(sample.y));
  surface.dataset.pointerActive = String(sample.active);
}
