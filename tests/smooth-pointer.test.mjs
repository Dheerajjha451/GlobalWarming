import assert from "node:assert/strict";
import test from "node:test";
import { followPointer } from "../lib/smooth-pointer.ts";

test("rapid pointer moves share one frame, ease to the last position, and settle on leave", (t) => {
  const frames = new Map();
  let time = 0;
  let id = 0;
  t.mock.method(performance, "now", () => time);
  t.after(() => {
    delete globalThis.requestAnimationFrame;
    delete globalThis.cancelAnimationFrame;
  });
  globalThis.requestAnimationFrame = (fn) => {
    frames.set(++id, fn);
    return id;
  };
  globalThis.cancelAnimationFrame = (key) => frames.delete(key);
  const field = Object.assign(new EventTarget(), {
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 400, height: 200 }),
  });
  let sample;
  const cleanup = followPointer(field, (value) => {
    sample = { ...value };
  });
  const point = (type, clientX, clientY) =>
    field.dispatchEvent(
      Object.assign(new Event(type), {
        clientX,
        clientY,
        pointerType: "mouse",
      }),
    );
  const tick = () => {
    const callbacks = [...frames.values()];
    frames.clear();
    time += 16;
    callbacks.forEach((fn) => fn(time));
  };
  point("pointerenter", 20, 40);
  tick();
  point("pointermove", 200, 100);
  point("pointermove", 390, 195);
  assert.equal(frames.size, 1);
  tick();
  assert.ok(sample.x > 20 && sample.x < 390);
  assert.ok(sample.y > 0.2 && sample.y < 0.975);
  for (let i = 0; i < 100; i++) tick();
  assert.equal(frames.size, 0);
  assert.equal(sample.x, 390);
  point("pointerleave", 400, 195);
  tick();
  assert.ok(!sample.active && sample.strength > 0 && sample.strength < 1);
  for (let i = 0; i < 100; i++) tick();
  assert.equal(sample.strength, 0);
  cleanup();
  point("pointermove", 0, 0);
  assert.equal(frames.size, 0);
});
