import { randomBytes } from "node:crypto";

function suffix(bytes = 4): string {
  return randomBytes(bytes).toString("hex").toUpperCase();
}

export function generateTrackingNumber(now: Date = new Date()): string {
  return `SDA-${now.getFullYear()}-${suffix()}`;
}

export function generateRequestNumber(now: Date = new Date()): string {
  return `PRC-${now.getFullYear()}-${suffix()}`;
}

export function generateQuoteReference(now: Date = new Date()): string {
  return `QTE-${now.getFullYear()}-${suffix()}`;
}
