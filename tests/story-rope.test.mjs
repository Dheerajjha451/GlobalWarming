import assert from "node:assert/strict";
import test from "node:test";
import { buildStoryRope, pinStage, ropeProgress } from "../lib/story-rope.ts";

for (const narrow of [false, true]) {
  test(`rope draws one turn per pin with continuous scroll intervals (narrow=${narrow})`, () => {
    const pins = [
      { x: 120, y: 100 },
      { x: narrow ? 120 : 700, y: 490 },
      { x: 120, y: 880 },
    ];
    const sections = buildStoryRope(pins, narrow);
    assert.equal(sections.length, pins.length * 2);
    for (let i = 0; i < sections.length; i++) {
      const part = sections[i];
      if (i) assert.equal(part.start, sections[i - 1].end);
      assert.equal(ropeProgress(part.start - 1, part.start, part.end), 0);
      assert.equal(ropeProgress(part.end + 1, part.start, part.end), 1);
      if (part.nailIndex === undefined) continue;
      const pin = pins[part.nailIndex];
      const curves = part.path
        .split(" C ")
        .slice(1)
        .map((segment) => segment.split(" ").map(Number));
      assert.equal(curves.length, 4);
      const entry = `${pin.x} ${pin.y - 7.5}`;
      const isEnd = part.nailIndex === 0 || part.nailIndex === pins.length - 1;
      const exitY = pin.y - (isEnd ? 7.5 : 9.5);
      const exit = `${pin.x} ${exitY}`;
      assert.ok(sections[i - 1].path.endsWith(entry));
      assert.ok(part.path.startsWith(`M ${entry} `));
      assert.ok(part.path.endsWith(exit));
      // Check the turn actually encircles the nail on both sides, with a horizontal lead-in and exit.
      assert.ok((curves[0][4] - pin.x) * (curves[2][4] - pin.x) < 0);
      assert.ok(curves[1][5] > pin.y);
      assert.equal(curves[0][1], pin.y - 7.5);
      assert.equal(curves[3][3], exitY);
      if (part.nailIndex === pins.length - 1) {
        assert.equal(exit, entry);
        assert.equal(i, sections.length - 1);
      }
      if (sections[i + 1])
        assert.ok(sections[i + 1].path.startsWith(`M ${exit} `));
    }
  });
}

test("the print and nail each arrive once across reverse scrolling and new layout measurements", () => {
  let stage = pinStage(0, 150);
  assert.equal(stage, "pending");
  stage = pinStage(90, 150, stage);
  assert.equal(stage, "print");
  assert.equal(pinStage(5, 250, stage), "print");
  stage = pinStage(135, 150, stage);
  assert.equal(stage, "pinned");
  assert.equal(pinStage(-800, 500, stage), "pinned");
});
