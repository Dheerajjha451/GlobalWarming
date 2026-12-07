import test from "node:test";
import assert from "node:assert/strict";
import { paintClimatePointer } from "../lib/climate-pointer.ts";

const position = {
  x: 50,
  y: 0.75,
  width: 200,
  active: true,
  strength: 1,
  drift: 0,
};
test("the climate lens and its weather share a clamped pointer position", () => {
  const values = new Map();
  const stage = {
    dataset: {},
    style: { setProperty: (key, value) => values.set(key, value) },
  };
  paintClimatePointer(stage, position);
  assert.equal(values.get("--pointer-x"), "25%");
  assert.equal(values.get("--pointer-y"), "75%");
  assert.equal(stage.dataset.pointerActive, "true");
  paintClimatePointer(stage, { ...position, x: 400, y: -1, active: false });
  assert.equal(values.get("--pointer-x"), "100%");
  assert.equal(values.get("--pointer-y"), "0%");
  assert.equal(stage.dataset.pointerActive, "false");
});
