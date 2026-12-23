/**
 * Security proof: the appointment-schedule action belongs to
 * google-appointment-schedules-connector alone. A copy in this package would be
 * a SECOND owner of the same mutation, on the older connector-config store and
 * around that connector's own gate, so its absence is pinned.
 *
 * Where it runs: this repository's own CI skips its tests (it declares host
 * packages as optional peers), and the host's extension suites run them at the
 * commit the host pins.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SOURCE = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), "..", "setup-actions.ts"),
  "utf-8",
);

describe("google-calendar setup actions", () => {
  it("google-calendar-connector no longer ships the appointment-schedule action", () => {
    expect(SOURCE.includes("addGoogleCalendarAppointmentScheduleAction")).toBe(false);
    expect(/export async function \w*Appointment\w*/.test(SOURCE)).toBe(false);
  });
});
