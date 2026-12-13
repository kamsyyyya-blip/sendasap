import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { generateQuoteReference } from "../lib/ids";
import { siteConfig, whatsappHref } from "../lib/site";
import {
  contactMessageSchema,
  quoteRequestSchema,
} from "../lib/site-validation";

const validQuote = {
  fullName: "Adaeze Okonkwo",
  email: "  Adaeze@Example.com ",
  phone: "0803 123 4567",
  service: "International Procurement",
  productDescription: "LED street lights, 60W, warm white, IP65.",
  quantity: "500 pieces",
  originCountry: "China",
  additionalInfo: "",
};

describe("quote request schema", () => {
  it("normalises email and phone, and drops blank extras", () => {
    const parsed = quoteRequestSchema.parse(validQuote);
    assert.equal(parsed.email, "adaeze@example.com");
    assert.equal(parsed.phone, "08031234567");
    assert.equal(parsed.additionalInfo, undefined);
  });

  it("rejects an unknown service", () => {
    const parsed = quoteRequestSchema.safeParse({
      ...validQuote,
      service: "Teleportation",
    });
    assert.equal(parsed.success, false);
  });

  it("rejects invalid phone numbers and thin descriptions", () => {
    assert.equal(
      quoteRequestSchema.safeParse({ ...validQuote, phone: "12345" }).success,
      false,
    );
    assert.equal(
      quoteRequestSchema.safeParse({
        ...validQuote,
        productDescription: "lights",
      }).success,
      false,
    );
  });

  it("accepts a filled honeypot without failing validation", () => {
    const parsed = quoteRequestSchema.safeParse({
      ...validQuote,
      website: "https://spam.example",
    });
    assert.equal(parsed.success, true);
  });
});

describe("contact message schema", () => {
  it("treats empty optional fields as absent", () => {
    const parsed = contactMessageSchema.parse({
      fullName: "Tunde Bakare",
      email: "tunde@example.com",
      phone: "",
      subject: "",
      message: "Please help me with shipping from Guangzhou.",
    });
    assert.equal(parsed.phone, undefined);
    assert.equal(parsed.subject, undefined);
  });

  it("normalises a provided phone and rejects a bad one", () => {
    const ok = contactMessageSchema.parse({
      fullName: "Tunde Bakare",
      email: "tunde@example.com",
      phone: "+234 803 111 2222",
      message: "Please help me with shipping from Guangzhou.",
    });
    assert.equal(ok.phone, "+2348031112222");

    const bad = contactMessageSchema.safeParse({
      fullName: "Tunde Bakare",
      email: "tunde@example.com",
      phone: "000",
      message: "Please help me with shipping from Guangzhou.",
    });
    assert.equal(bad.success, false);
  });

  it("requires a meaningful message", () => {
    const parsed = contactMessageSchema.safeParse({
      fullName: "Tunde Bakare",
      email: "tunde@example.com",
      message: "Hi",
    });
    assert.equal(parsed.success, false);
  });
});

describe("quote references and WhatsApp links", () => {
  it("generates readable, unique references", () => {
    const now = new Date("2026-04-01T00:00:00Z");
    const first = generateQuoteReference(now);
    assert.match(first, /^QTE-2026-[0-9A-F]{8}$/);
    assert.notEqual(first, generateQuoteReference(now));
  });

  it("builds an encoded WhatsApp link from the central number", () => {
    const href = whatsappHref("Hello & welcome");
    assert.match(
      href,
      new RegExp(`^https://wa\\.me/${siteConfig.contact.whatsapp}\\?text=`),
    );
    assert.equal(
      decodeURIComponent(href.split("?text=")[1]),
      "Hello & welcome",
    );
  });
});
