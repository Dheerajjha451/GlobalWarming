export type PointerSample = {
  x: number;
  y: number;
  strength: number;
  drift: number;
  width: number;
  active: boolean;
};

export function followPointer(
  element: HTMLElement,
  render: (sample: PointerSample) => void,
) {
  const sample: PointerSample = {
    x: 0,
    y: 0,
    strength: 0,
    drift: 0,
    width: 1,
    active: false,
  };
  let targetX = 0;
  let targetY = 0;
  let height = 1;
  let frame = 0;
  let lastTime = 0;

  function paint(time: number) {
    frame = 0;
    const elapsed = Math.min(48, Math.max(1, time - lastTime));
    lastTime = time;
    const targetStrength = Number(sample.active);
    const follow = 1 - Math.exp(-elapsed / 62);
    const previousX = sample.x;
    sample.x += (targetX - sample.x) * follow;
    sample.y += (targetY - sample.y) * follow;
    sample.strength +=
      (targetStrength - sample.strength) *
      (1 - Math.exp(-elapsed / (sample.active ? 85 : 145)));
    const velocity = Math.tanh((sample.x - previousX) / elapsed);
    sample.drift += (velocity - sample.drift) * follow;
    const settled =
      Math.abs(targetX - sample.x) + Math.abs(targetY - sample.y) * height <
        0.15 &&
      Math.abs(targetStrength - sample.strength) + Math.abs(sample.drift) <
        0.004;
    if (settled)
      Object.assign(sample, {
        x: targetX,
        y: targetY,
        strength: targetStrength,
        drift: 0,
      });
    render(sample);
    if (!settled) frame = requestAnimationFrame(paint);
  }
  function schedule() {
    if (frame) return;
    lastTime = performance.now();
    frame = requestAnimationFrame(paint);
  }
  function move(event: PointerEvent) {
    const rect = element.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    sample.width = rect.width;
    height = rect.height;
    targetX = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
    targetY = Math.max(
      0,
      Math.min(1, (event.clientY - rect.top) / rect.height),
    );
    if (!sample.active && sample.strength < 0.01)
      Object.assign(sample, { x: targetX, y: targetY });
    sample.active = true;
    schedule();
  }
  function leave() {
    sample.active = false;
    schedule();
  }
  function end(event: PointerEvent) {
    if (event.pointerType !== "mouse") leave();
  }
  element.addEventListener("pointerenter", move);
  element.addEventListener("pointerdown", move);
  element.addEventListener("pointermove", move);
  element.addEventListener("pointerleave", leave);
  element.addEventListener("pointercancel", leave);
  element.addEventListener("pointerup", end);
  return () => {
    cancelAnimationFrame(frame);
    element.removeEventListener("pointerenter", move);
    element.removeEventListener("pointerdown", move);
    element.removeEventListener("pointermove", move);
    element.removeEventListener("pointerleave", leave);
    element.removeEventListener("pointercancel", leave);
    element.removeEventListener("pointerup", end);
  };
}
