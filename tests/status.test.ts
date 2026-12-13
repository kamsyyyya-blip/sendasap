import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  PROCUREMENT_STATUSES,
  SHIPMENT_STATUSES,
  freightTypeLabel,
  isFreightType,
  isProcurementStatus,
  isShipmentStatus,
  procurementStatusLabel,
  procurementTone,
  shipmentStatusIndex,
  shipmentStatusLabel,
  shipmentTone,
} from "../lib/status";
import { generateRequestNumber, generateTrackingNumber } from "../lib/ids";

describe("shipment status helpers", () => {
  it("keeps a strict lifecycle order", () => {
    assert.deepEqual(SHIPMENT_STATUSES, [
      "PENDING",
      "IN_TRANSIT",
      "CUSTOMS_CLEARANCE",
      "ARRIVED_LAGOS",
      "DELIVERED",
    ]);
    assert.equal(shipmentStatusIndex("CUSTOMS_CLEARANCE"), 2);
    assert.equal(shipmentStatusIndex("UNKNOWN"), 0);
  });

  it("guards unknown values", () => {
    assert.equal(isShipmentStatus("DELIVERED"), true);
    assert.equal(isShipmentStatus("delivered"), false);
    assert.equal(isProcurementStatus("quoted"), true);
    assert.equal(isProcurementStatus("QUOTED"), false);
    assert.equal(isFreightType("cargo"), true);
    assert.equal(isFreightType("air"), false);
  });

  it("falls back to safe labels", () => {
    assert.equal(shipmentStatusLabel("ARRIVED_LAGOS"), "Arrived in Lagos");
    assert.equal(shipmentStatusLabel("NOPE"), "Pending pickup");
    assert.equal(procurementStatusLabel("quoted"), "Quote ready");
    assert.equal(procurementStatusLabel("NOPE"), "Sourcing");
    assert.equal(freightTypeLabel("express"), "Express air");
  });

  it("maps statuses to visual tones", () => {
    assert.equal(shipmentTone("PENDING"), "neutral");
    assert.equal(shipmentTone("IN_TRANSIT"), "active");
    assert.equal(shipmentTone("CUSTOMS_CLEARANCE"), "attention");
    assert.equal(shipmentTone("DELIVERED"), "done");
    assert.equal(procurementTone("sourcing"), "neutral");
    assert.equal(procurementTone("quoted"), "attention");
    assert.equal(procurementTone("completed"), "done");
  });

  it("defines all procurement stages", () => {
    assert.deepEqual(PROCUREMENT_STATUSES, [
      "sourcing",
      "quoted",
      "ordered",
      "completed",
    ]);
  });
});

describe("identifier generation", () => {
  it("creates prefixed, readable tracking numbers", () => {
    const now = new Date("2026-02-03T10:00:00Z");
    assert.match(generateTrackingNumber(now), /^SDA-2026-[0-9A-F]{8}$/);
    assert.match(generateRequestNumber(now), /^PRC-2026-[0-9A-F]{8}$/);
  });

  it("does not repeat consecutive identifiers", () => {
    const first = generateTrackingNumber();
    const second = generateTrackingNumber();
    assert.notEqual(first, second);
  });
});
