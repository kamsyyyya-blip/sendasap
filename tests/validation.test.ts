import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  NIGERIAN_PHONE_PATTERN,
  normalizeNigerianPhone,
  procurementSchema,
  procurementStatusSchema,
  shipmentSchema,
  shipmentStatusSchema,
  signInSchema,
  signUpSchema,
} from "../lib/validation";

const validSignUp = {
  fullName: "Adaeze Okonkwo",
  email: "  Adaeze@Example.com ",
  phone: "0803 123 4567",
  password: "longenough1",
  confirmPassword: "longenough1",
};

describe("Nigerian phone handling", () => {
  it("normalises local, spaced and international numbers", () => {
    assert.equal(normalizeNigerianPhone("0803 123 4567"), "08031234567");
    assert.equal(normalizeNigerianPhone("+234 (803) 123-4567"), "+2348031234567");
    assert.equal(normalizeNigerianPhone("2348031234567"), "+2348031234567");
  });

  it("accepts valid formats in sign-up", () => {
    for (const phone of [
      "08031234567",
      "0705 111 2222",
      "+234 903 555 1234",
      "2348100000000",
    ]) {
      const parsed = signUpSchema.safeParse({ ...validSignUp, phone });
      assert.equal(parsed.success, true, phone);
    }
  });

  it("rejects invalid formats in sign-up", () => {
    for (const phone of ["12345", "0603123456", "+1 555 123 4567", ""]) {
      const parsed = signUpSchema.safeParse({ ...validSignUp, phone });
      assert.equal(parsed.success, false, phone);
    }
  });

  it("exposes a pattern matching normalised numbers", () => {
    assert.match("08031234567", NIGERIAN_PHONE_PATTERN);
    assert.match("+2348031234567", NIGERIAN_PHONE_PATTERN);
    assert.doesNotMatch("0812123456", NIGERIAN_PHONE_PATTERN);
  });
});

describe("auth schemas", () => {
  it("lowercases and trims emails", () => {
    const parsed = signInSchema.parse({
      email: "  ADAEZE@Example.com ",
      password: "secret",
    });
    assert.equal(parsed.email, "adaeze@example.com");
  });

  it("rejects mismatched confirm passwords", () => {
    const parsed = signUpSchema.safeParse({
      ...validSignUp,
      confirmPassword: "different1",
    });
    assert.equal(parsed.success, false);
    if (!parsed.success) {
      assert.equal(
        parsed.error.flatten().fieldErrors.confirmPassword?.[0],
        "Passwords do not match",
      );
    }
  });

  it("enforces a minimum password length", () => {
    const parsed = signUpSchema.safeParse({
      ...validSignUp,
      password: "short",
      confirmPassword: "short",
    });
    assert.equal(parsed.success, false);
  });
});

describe("shipment schemas", () => {
  it("applies the Lagos default destination", () => {
    const parsed = shipmentSchema.parse({
      origin: "Guangzhou",
      freightType: "cargo",
    });
    assert.equal(parsed.destination, "Lagos, Nigeria");
  });

  it("rejects unknown freight types", () => {
    const parsed = shipmentSchema.safeParse({
      origin: "Guangzhou",
      destination: "Lagos",
      freightType: "rocket",
    });
    assert.equal(parsed.success, false);
  });

  it("rejects unknown shipment statuses", () => {
    const parsed = shipmentStatusSchema.safeParse({
      shipmentId: "4f0c2a8e-7a4b-4a0b-a1b2-9d2c3e4f5a6b",
      status: "LOST",
    });
    assert.equal(parsed.success, false);
  });

  it("treats blank notes as undefined", () => {
    const parsed = shipmentStatusSchema.parse({
      shipmentId: "4f0c2a8e-7a4b-4a0b-a1b2-9d2c3e4f5a6b",
      status: "IN_TRANSIT",
      note: "   ",
      customsNotes: "",
    });
    assert.equal(parsed.note, undefined);
    assert.equal(parsed.customsNotes, undefined);
  });
});

describe("procurement schemas", () => {
  it("coerces quantity from form strings", () => {
    const parsed = procurementSchema.parse({
      productName: "LED lights",
      quantity: "40",
      description: "Warm white, IP65, with brackets please.",
    });
    assert.equal(parsed.quantity, 40);
  });

  it("rejects zero quantity", () => {
    const parsed = procurementSchema.safeParse({
      productName: "LED lights",
      quantity: "0",
      description: "Warm white, IP65, with brackets please.",
    });
    assert.equal(parsed.success, false);
  });

  it("only accepts http(s) sourcing links", () => {
    const javascript = procurementSchema.safeParse({
      productName: "LED lights",
      sourceUrl: "javascript:alert(1)",
      quantity: "1",
      description: "Warm white, IP65, with brackets please.",
    });
    assert.equal(javascript.success, false);

    const https = procurementSchema.safeParse({
      productName: "LED lights",
      sourceUrl: "https://detail.1688.com/offer/123.html",
      quantity: "1",
      description: "Warm white, IP65, with brackets please.",
    });
    assert.equal(https.success, true);
  });

  it("treats an empty sourcing URL as absent", () => {
    const parsed = procurementSchema.parse({
      productName: "LED lights",
      sourceUrl: "",
      quantity: "2",
      description: "Warm white, IP65, with brackets please.",
    });
    assert.equal(parsed.sourceUrl, undefined);
  });

  it("allows an empty quote but rejects negative amounts", () => {
    const empty = procurementStatusSchema.parse({
      requestId: "4f0c2a8e-7a4b-4a0b-a1b2-9d2c3e4f5a6b",
      status: "quoted",
      quotedAmount: "",
    });
    assert.equal(empty.quotedAmount, undefined);

    const negative = procurementStatusSchema.safeParse({
      requestId: "4f0c2a8e-7a4b-4a0b-a1b2-9d2c3e4f5a6b",
      status: "quoted",
      quotedAmount: "-5",
    });
    assert.equal(negative.success, false);
  });
});
