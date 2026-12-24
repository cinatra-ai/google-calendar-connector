/**
 * Security proof: the appointment-schedule action belongs to
 * google-appointment-schedules-connector alone. A copy in this package would be
 * a SECOND owner of the same mutation, on the older connector-config store and
 * around that connector's own gate, so its absence is pinned.
 *
 * The test imports the setup-actions module and reads the names it really
 * exports. Every form of export counts, and a comment does not.
 *
 * Where it runs: this repository's own CI skips its tests (it declares host
 * packages as optional peers), and the host's extension suites run them at the
 * commit the host pins.
 */
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ redirect: () => {} }));

import * as setupActions from "../setup-actions";

describe("google-calendar setup actions", () => {
  it("export no appointment-schedule action", () => {
    const names = Object.keys(setupActions);
    // The module really loaded, so an empty match below means something.
    expect(names).toContain("disconnectGoogleCalendarConnectionAction");
    // The owning connector calls the action `addSchedule`, so either word counts.
    expect(names.filter((name) => /appointment|schedule/i.test(name))).toEqual([]);
  });
});
