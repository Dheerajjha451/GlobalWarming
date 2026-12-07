import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { shouldReduceMotion } from "../lib/motion-preference.ts";

test("the initial document enables the same full-motion mode for CSS and canvas", () => {
  const layout = readFileSync(
    new URL("../app/layout.tsx", import.meta.url),
    "utf8",
  );
  const mode = layout.match(/<html\b[^>]*data-motion="([^"]+)"/)?.[1];
  globalThis.document = { documentElement: { dataset: { motion: mode } } };
  globalThis.window = { matchMedia: () => ({ matches: true }) };
  try {
    assert.equal(mode, "full");
    assert.equal(shouldReduceMotion(), false);
  } finally {
    delete globalThis.window;
    delete globalThis.document;
  }
});
