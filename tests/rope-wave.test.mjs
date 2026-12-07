import assert from "node:assert/strict";
import test from "node:test";
import { extendingRopePath, sampleRopeGuide } from "../lib/rope-wave.ts";

test("the strand bends near its departure, moves at the drawing tip, and stays fixed at both nails", () => {
  const guide = sampleRopeGuide({
    getTotalLength: () => 464,
    getPointAtLength: (x) => ({ x, y: 0 }),
  });
  const rest = extendingRopePath(guide, 11, 1);
  const drawing = extendingRopePath(guide, 11, 0.5);
  const crests = [...rest.matchAll(/Q ([\d.]+) (-?[\d.]+)/g)].map((match) => ({
    x: Number(match[1]),
    y: Number(match[2]),
  }));
  assert.ok(crests.some((point) => point.x < 40 && point.y > 7));
  assert.ok(crests.some((point) => point.x > 400 && point.y < -6));
  assert.notEqual(rest, drawing);
  for (const path of [rest, drawing]) {
    assert.ok(path.startsWith("M 0.00 0.00 "));
    assert.ok(path.endsWith("L 464.00 0.00"));
  }
});
