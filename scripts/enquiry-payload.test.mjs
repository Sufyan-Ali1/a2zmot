import assert from "node:assert/strict";
import test from "node:test";
import { buildContactPayload, FLEET_MESSAGE_MAX_LENGTH } from "../lib/enquiries/payload.ts";
import { validateEnquiry, vehicleTypes, fleetServices } from "../lib/enquiries/validation.ts";

test("fleet extras are folded into message and fit the shared contract at maximum lengths", () => {
  const data = new FormData();
  for (const [key, value] of Object.entries({ fullName: "Fleet Customer", phone: "01234567890", email: "fleet@example.com", businessName: "B".repeat(200), appointmentDate: "9999-12-31", message: "M".repeat(FLEET_MESSAGE_MAX_LENGTH) })) data.set(key, value);
  for (const value of vehicleTypes) data.append("vehicleTypes", value);
  for (const value of fleetServices) data.append("services", value);
  const payload = buildContactPayload(data, "fleet");
  assert.ok(payload.message.includes(`Business name: ${"B".repeat(200)}`));
  assert.ok(payload.message.includes(vehicleTypes.join(", ")));
  assert.ok(payload.message.includes(fleetServices.join(", ")));
  assert.ok(payload.message.endsWith("M".repeat(FLEET_MESSAGE_MAX_LENGTH)));
  assert.ok(payload.message.length <= 5000);
  assert.ok(!("businessName" in payload) && !("services" in payload) && !("vehicleTypes" in payload));
  assert.ok(validateEnquiry(payload).enquiry);
  data.set("message", "");
  const withoutMessage = buildContactPayload(data, "fleet");
  assert.ok(validateEnquiry(withoutMessage).enquiry);
  assert.ok(withoutMessage.message.includes("Fleet services enquiry"));
  data.delete("appointmentDate");
  assert.ok(validateEnquiry(buildContactPayload(data, "fleet")).errors.appointmentDate);
});
