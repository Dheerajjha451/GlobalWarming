import assert from "node:assert/strict";
import test from "node:test";
import { grassBend } from "../lib/meadow-wind.ts";

test("the cursor parts nearby tufts, keeps a wave at its center and leaves distant grass still", () => {
  assert.ok(grassBend(170, 200, 125, 0).angle < -18);
  assert.ok(grassBend(230, 200, 125, 0).angle > 18);
  assert.equal(grassBend(200, 200, 125, 0).wave, 14);
  assert.ok(grassBend(200, 200, 125, -1).angle < 0);
  assert.equal(grassBend(500, 200, 125, 0).wave, 0);
});
