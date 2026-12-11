import { test } from "node:test";
import assert from "node:assert/strict";
import { getOfferState, savings } from "../lib/preview-offer";

const now = new Date("2026-12-11T12:00:00Z");
test("no countdown until the preview is available", () => {
  assert.equal(getOfferState({ status: "new", offer_expires_at: null, purchased_at: null }, now), "pending");
});
test("offer is active before its expiry", () => {
  assert.equal(getOfferState({ status: "ready", offer_expires_at: "2026-12-12T11:00:00Z", purchased_at: null }, now), "active");
});
test("expired offer stays expired", () => {
  assert.equal(getOfferState({ status: "ready", offer_expires_at: "2026-12-11T11:59:59Z", purchased_at: null }, now), "expired");
});
test("purchased wins", () => {
  assert.equal(getOfferState({ status: "ready", offer_expires_at: "2026-12-10T00:00:00Z", purchased_at: "2026-12-10T00:00:00Z" }, now), "purchased");
});
test("$1,000 regular and $500 offer saves $500, 50%", () => {
  assert.deepEqual(savings(1000, 500), { amount: 500, percent: 50 });
});
