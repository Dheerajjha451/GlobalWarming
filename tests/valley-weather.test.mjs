import assert from "node:assert/strict";
import test from "node:test";
import { drawValleyWeather } from "../lib/valley-weather.ts";

function rainFrame(time, intensity) {
  const drops = [];
  const ctx = {
    clearRect() {},
    beginPath() {},
    moveTo() {},
    stroke() {},
    lineTo(x, y) {
      drops.push([x, y]);
    },
  };
  drawValleyWeather(ctx, 640, 480, time, "rain", intensity, 0.5);
  return drops;
}

test("raindrops descend from frame to frame and a stronger storm has more drops", () => {
  const first = rainFrame(0, 0);
  const next = rainFrame(0.02, 0);
  assert.ok(next[0][1] > first[0][1]);
  assert.ok(rainFrame(0, 1).length > first.length);
});
