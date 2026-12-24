import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ADS_PLAN, COMPLETE_SYSTEM, GET_FOUND_PLAN, GET_LEADS_PLAN, PACKAGE_SAVINGS, PUBLIC_PLANS, RINGBOSS_PLANS, WEBSITE_INCENTIVE,
  WEBSITE_INCENTIVE_TOTAL, WEBSITE_PLAN, formatCad, formatPlanPrice, planCadenceLabel,
} from "../lib/public-pricing";
import { INQUIRY_PACKAGE_OPTIONS } from "../lib/packages";

const label = (p: typeof WEBSITE_PLAN) => `${formatPlanPrice(p)}${planCadenceLabel(p)}`;

test("professional website is $1,000 CAD one-time", () => {
  assert.equal(formatPlanPrice(WEBSITE_PLAN), "$1,000 CAD");
  assert.equal(planCadenceLabel(WEBSITE_PLAN), "one-time");
});
test("Get Found is $199 CAD/month and ad management $299 CAD/month plus ad spend", () => {
  assert.equal(label(GET_FOUND_PLAN), "$199 CAD/month");
  assert.equal(label(ADS_PLAN), "$299 CAD/month + ad spend");
});
test("Get Leads is $449 CAD/month plus ad spend and saves $49/month", () => {
  assert.equal(label(GET_LEADS_PLAN), "$449 CAD/month + ad spend");
  assert.equal(PACKAGE_SAVINGS, 49);
});
test("website incentive is $500 with six months of Get Leads, $3,194 CAD in total", () => {
  assert.equal(WEBSITE_INCENTIVE.websiteAmount, 500);
  assert.equal(WEBSITE_INCENTIVE.months, 6);
  assert.equal(formatCad(WEBSITE_INCENTIVE_TOTAL), "$3,194 CAD");
});
test("there is no $699 plan", () => {
  assert.equal(PUBLIC_PLANS.some((p) => p.amount === 699), false);
});
test("RingBoss is $39 and $99 USD/month", () => {
  assert.deepEqual(RINGBOSS_PLANS.map(label), ["$39 USD/month", "$99 USD/month"]);
});
test("every plan and the incentive can be preselected in the contact intake", () => {
  const options: readonly string[] = INQUIRY_PACKAGE_OPTIONS;
  for (const p of PUBLIC_PLANS) assert.ok(options.includes(p.inquiry), p.inquiry);
  assert.ok(options.includes(WEBSITE_INCENTIVE.inquiry));
});
test("Complete Growth System is a custom quote with no advertised price, reachable from the intake", () => {
  assert.equal(COMPLETE_SYSTEM.priceLabel, "Custom quote");
  assert.equal(/\d/.test(COMPLETE_SYSTEM.priceLabel), false);
  assert.equal(COMPLETE_SYSTEM.cta, "Request My Growth Plan");
  const options: readonly string[] = INQUIRY_PACKAGE_OPTIONS;
  assert.ok(options.includes(COMPLETE_SYSTEM.inquiry));
});
