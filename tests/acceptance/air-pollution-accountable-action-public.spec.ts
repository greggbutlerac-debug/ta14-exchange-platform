import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

describe('air-pollution accountable action public overview', () => {
  const dir = resolve(process.cwd(), 'apps/web/app/showrooms');
  const page = readFileSync(resolve(dir, 'air-pollution-accountable-action/page.tsx'), 'utf8');
  const registry = readFileSync(resolve(dir, 'showroomRegistry.ts'), 'utf8');
  const environment = readFileSync(resolve(dir, 'environmental-atmospheric/page.tsx'), 'utf8');
  const sharedChallenge = readFileSync(resolve(dir, 'ShowroomReviewChallenge.tsx'), 'utf8');
  it('registers the bounded overview, not the unreleased review master', () => {
    expect(registry).toContain('/showrooms/air-pollution-accountable-action');
    expect(registry).not.toContain('/showrooms/brugge-research-examination');
    expect(environment).toContain('/showrooms/air-pollution-accountable-action');
    expect(environment).not.toContain('/showrooms/brugge-research-examination');
    expect(sharedChallenge).toContain("slug==='air-pollution-accountable-action'");
    expect(page).toContain('remain on scientific release HOLD');
    expect(page).not.toContain('TA14_Brugge_Research_Examination_v4');
    expect(page).not.toContain('<img');
  });
  it('presents eleven original sources and a distinct TA-14 proposal', () => {
    expect([...page.matchAll(/\['\d{2}',/g)]).toHaveLength(11);
    expect(page).toContain('EXHIBIT 12 · SEPARATE TA-14 PROPOSAL');
    expect(page).toContain('None of the cited publications tested TA-14.');
    expect(page).toContain('without pretending that governance was enforced retroactively.');
    expect(page).toContain('<BruggeAcademyChallenge />');
  });
});
