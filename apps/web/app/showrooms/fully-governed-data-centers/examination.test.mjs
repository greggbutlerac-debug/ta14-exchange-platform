import { test } from "vitest";
import assert from "node:assert/strict";
import { determine, invalidateStanding } from "./governance.ts";

const valid = { power: 10, cooling: 10, water: 20 };
const ready = {
  evidence: true,
  authority: true,
  standing: true,
  prohibited: false,
  conflict: false,
};

const cases = [
  ["Canonical shortfall", { power: 15, cooling: 14, water: 20 }, ready, "HOLD"],
  ["All predicates established", valid, ready, "ALLOW"],
  ["Electrical shortfall", { ...valid, power: 13 }, ready, "HOLD"],
  ["Thermal shortfall", { ...valid, cooling: 12 }, ready, "HOLD"],
  ["Water shortfall", { ...valid, water: 31 }, ready, "HOLD"],
  ["Evidence absent", valid, { ...ready, evidence: false }, "HOLD"],
  ["Authority absent", valid, { ...ready, authority: false }, "HOLD"],
  ["Standing absent", valid, { ...ready, standing: false }, "HOLD"],
  ["Controlling prohibition", valid, { ...ready, prohibited: true }, "DENY"],
  ["Authority conflict", valid, { ...ready, conflict: true }, "ESCALATE"],
  ["Controlling prohibition with conflict", valid, { ...ready, prohibited: true, conflict: true }, "DENY"],
  ["Invalid negative demand", { ...valid, power: -1 }, ready, "HOLD"],
  ["Invalid non-finite demand", { ...valid, power: NaN }, ready, "HOLD"],
  ["Changed request invalidates prior standing", valid, invalidateStanding(ready), "HOLD"],
];

for (const [name, request, checks, expected] of cases) {
  test(name, () => {
    assert.equal(determine(request, checks).decision, expected);
  });
}
