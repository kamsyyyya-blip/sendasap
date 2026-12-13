import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { magneticOffset } from "../lib/magnetic";

const geometry = { left: 100, top: 200, width: 160, height: 48 };

describe("magnetic button offset", () => {
  it("is neutral at the centre", () => {
    assert.deepEqual(
      magneticOffset({ pointerX: 180, pointerY: 224, geometry }),
      { x: 0, y: 0 },
    );
  });

  it("moves toward the pointer but is capped", () => {
    const atEdge = magneticOffset({
      pointerX: 300,
      pointerY: 300,
      geometry,
    });
    assert.deepEqual(atEdge, { x: 8, y: 8 });

    const near = magneticOffset({
      pointerX: 190,
      pointerY: 224,
      geometry,
    });
    assert.deepEqual(near, { x: 2.2, y: 0 });
  });

  it("is symmetric on the negative side", () => {
    const left = magneticOffset({
      pointerX: 170,
      pointerY: 224,
      geometry,
    });
    assert.deepEqual(left, { x: -2.2, y: 0 });
  });

  it("respects a custom strength and cap", () => {
    const offset = magneticOffset({
      pointerX: 280,
      pointerY: 204,
      geometry,
      strength: 0.1,
      max: 4,
    });
    assert.deepEqual(offset, { x: 4, y: -2 });
  });
});
