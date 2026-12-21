import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ADS_PLAN, BUNDLE_PLAN, BUNDLE_SAVINGS, MAPS_PLAN, RINGBOSS_PLANS, WEBSITE_PLAN, formatPlanPrice, planCadenceLabel,
} from "../lib/public-pricing";

test("professional website is $1,000 CAD one-time", () => {
  assert.equal(formatPlanPrice(WEBSITE_PLAN), "$1,000 CAD");
  assert.equal(planCadenceLabel(WEBSITE_PLAN), "one-time");
});
test("Maps is $199 CAD/month and ads $299 CAD/month plus ad spend", () => {
  assert.equal(`${formatPlanPrice(MAPS_PLAN)}${planCadenceLabel(MAPS_PLAN)}`, "$199 CAD/month");
  assert.equal(`${formatPlanPrice(ADS_PLAN)}${planCadenceLabel(ADS_PLAN)}`, "$299 CAD/month + ad spend");
});
test("bundle is $449 CAD/month plus ad spend and saves $49/month", () => {
  assert.equal(`${formatPlanPrice(BUNDLE_PLAN)}${planCadenceLabel(BUNDLE_PLAN)}`, "$449 CAD/month + ad spend");
  assert.equal(BUNDLE_SAVINGS, 49);
});
test("RingBoss is $39 and $99 USD/month", () => {
  assert.deepEqual(RINGBOSS_PLANS.map((p) => `${formatPlanPrice(p)}${planCadenceLabel(p)}`), ["$39 USD/month", "$99 USD/month"]);
});
