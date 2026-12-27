import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

const root = "apps/web/app/";
const read = (path: string) => readFileSync(root + path, "utf8");

describe("Lighting and acoustic integrity research pathways", () => {
  const operations = read("environmental-integrity-governance/operations/page.tsx");
  const research = read("environmental-integrity-governance/light-sound/page.tsx");
  const front = read("environmental-integrity-governance/page.tsx");
  const building = read("built-environment/page.tsx");

  it("keeps sound and adds a research-labeled optical evidence channel", () => {
    expect(operations).toContain('"Sound",');
    expect(operations).toContain('"Lighting / spectral exposure (research)"');
  });

  it("provides two proposed pathways and explicit research-only rendering", () => {
    expect(operations).toContain('href: "/environmental-integrity-governance/light-sound#lighting"');
    expect(operations).toContain('href: "/environmental-integrity-governance/light-sound#acoustics"');
    expect(operations.match(/research: true/g)).toHaveLength(2);
    expect(operations).toContain("RESEARCH PROPOSAL · NOT VALIDATED OR LIVE");
    expect(operations).toContain("Nine connected pathways and two research extensions");
  });

  it("exposes the proposed work without replacing existing doors or asserting live integration", () => {
    expect(front).toContain("SIX DOORS");
    expect(front).toContain("proposed lighting and acoustic integrity research");
    expect(building).toContain('href="/environmental-integrity-governance/light-sound"');
    expect(building).toContain("Not a live");
  });

  it("preserves a separate evidence, intervention and outcome discipline with no universal thresholds", () => {
    expect(research).toContain('id: "lighting"');
    expect(research).toContain('id: "acoustics"');
    expect(research).toContain("PROPOSED RESEARCH · NOT VALIDATED OR LIVE");
    for (const stage of ["Baseline", "Evidence sufficiency", "Intervention threshold", "Declared determination", "Bounded intervention", "Post-performance record", "Outcome closure"]) {
      expect(research).toContain('["' + stage + '"');
    }
    expect(research).toContain("not a claim that the HVAC-specific fourteen field steps or NIRET transfer directly");
    expect(research).toContain("not conversations");
  });
});
