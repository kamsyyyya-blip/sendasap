import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { tiltAngles } from "../lib/tilt";

const geometry = { left: 100, top: 200, width: 200, height: 100 };

describe("3D tilt angles", () => {
  it("is flat at the centre", () => {
    assert.deepEqual(
      tiltAngles({ pointerX: 200, pointerY: 250, geometry }),
      { rotateX: 0, rotateY: 0 },
    );
  });

  it("tilts toward the pointer at the edges", () => {
    assert.deepEqual(
      tiltAngles({ pointerX: 100, pointerY: 200, geometry }),
      { rotateX: 6, rotateY: -6 },
    );
    assert.deepEqual(
      tiltAngles({ pointerX: 300, pointerY: 300, geometry }),
      { rotateX: -6, rotateY: 6 },
    );
  });

  it("clamps points outside the card", () => {
    assert.deepEqual(
      tiltAngles({ pointerX: 900, pointerY: -400, geometry }),
      { rotateX: 6, rotateY: 6 },
    );
  });

  it("respects a custom maximum", () => {
    assert.deepEqual(
      tiltAngles({ pointerX: 300, pointerY: 250, geometry, max: 3 }),
      { rotateX: 0, rotateY: 3 },
    );
  });
});
