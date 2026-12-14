import assert from "node:assert/strict";
import test from "node:test";
import { ASSEMBLY, segment } from "../components/assembly.ts";

test("montage, openen en camerabeweging zijn omkeerbaar", () => {
  for (const [part, range] of Object.entries(ASSEMBLY)) {
    if (!Array.isArray(range)) continue;
    assert.equal(segment(0, ...range), 0, `${part} begint bij het begin`);
    assert.equal(segment(1, ...range), 1, `${part} eindigt bij het einde`);
    const midpoint = (range[0] + range[1]) / 2;
    assert.ok(segment(midpoint, ...range) > 0);
    assert.ok(segment(midpoint, ...range) < 1);
    assert.equal(segment(0, ...range), 0, `${part} keert terug bij omhoog scrollen`);
  }
});

test("het scherm opent na montage en licht op vóór de cameradoorgang", () => {
  assert.ok(ASSEMBLY.display[1] <= ASSEMBLY.opening[0]);
  assert.ok(ASSEMBLY.opening[1] <= ASSEMBLY.power[0]);
  assert.ok(ASSEMBLY.power[1] <= ASSEMBLY.camera[1]);
  assert.equal(segment(0.7, ...ASSEMBLY.power), 0);
  assert.equal(segment(0.86, ...ASSEMBLY.power), 1);
});

test("scrollsegmenten blijven binnen 0 en 1", () => {
  assert.equal(segment(-10, 0.2, 0.7), 0);
  assert.equal(segment(10, 0.2, 0.7), 1);
});
