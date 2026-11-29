import assert from "node:assert/strict";
import test from "node:test";
import { quoteVisit, travelFeeInr } from "../src/index.ts";

test("travel is free at 5 km and under", () => {
  assert.equal(travelFeeInr(4.9), 0);
  assert.equal(travelFeeInr(5), 0);
});

test("over 5 km the whole distance is billed at 20 rupees", () => {
  assert.equal(travelFeeInr(5.1), 102);
  assert.equal(travelFeeInr(8), 160);
  assert.equal(travelFeeInr(12), 240);
  assert.equal(travelFeeInr(15), 300);
  assert.equal(travelFeeInr(20), 400);
});

test("nurse quote matches the locked receipt", () => {
  const q = quoteVisit({ role: "nurse", hourlyRate: 400, hours: 3, distanceKm: 12 });
  assert.equal(q.careInr, 1200);
  assert.equal(q.travelInr, 240);
  assert.equal(q.platformFeeInr, 60);
  assert.equal(q.customerPaysInr, 1500);
  assert.equal(q.commissionInr, 180);
  assert.equal(q.caregiverReceivesInr, 1260);
  assert.equal(q.platformKeepsInr, 240);
  assert.equal(q.needsSecondConfirm, false);
});

test("a long trip asks for a second confirmation", () => {
  const q = quoteVisit({ role: "nurse", hourlyRate: 250, hours: 3, distanceKm: 20 });
  assert.equal(q.travelInr, 400);
  assert.equal(q.needsSecondConfirm, true);
});

test("doctor commission is capped at 149", () => {
  const q = quoteVisit({ role: "doctor", hourlyRate: 1500, hours: 4, distanceKm: 3 });
  assert.equal(q.careInr, 1500);
  assert.equal(q.commissionInr, 149);
  assert.equal(q.travelInr, 0);
});
