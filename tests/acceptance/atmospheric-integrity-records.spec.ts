import { describe, expect, it } from 'vitest';
import { baseline, calculate, allocateCost, scenarios } from '../../apps/web/app/atmospheric-integrity-records/model';
import { readFileSync } from 'node:fs';
describe('AIR educational calculator and entrance', () => {
  it('reconciles the example and energy-to-occupancy coupling', () => {
    const r=calculate(baseline)!;
    expect(r.energy).toBeCloseTo(100.8);
    expect(r.cost).toBeCloseTo(14.112);
    expect(r.personHours).toBe(384);
    expect(r.costPerPersonHour).toBeCloseTo(.03675);
    expect(r.cop).toBeCloseTo(2.93);
    expect(r.eer).toBe(10);
    expect(r.kwPerTon).toBeCloseTo(1.2);
  });
  it('avoids false ratios when data denominators are zero', () => {
    const r=calculate({...baseline,kw:0,occupants:0,hours:0})!;
    expect(r.cop).toBeNull(); expect(r.costPerOccupant).toBeNull();
    expect(r.costPerPersonHour).toBeNull();
    expect(calculate({...baseline,tariff:-1})).toBeNull();
  });
  it('allocates rounded cents without creating or losing a cent', () => {
    expect(allocateCost(14.112, 60)).toEqual({publicCost:8.47,nonPublicCost:5.64});
    expect(allocateCost(0.01, 50)).toEqual({publicCost:0.01,nonPublicCost:0});
    expect(allocateCost(14.112, 101)).toBeNull();
  });
  it('keeps exception scenarios explicitly non-permissive', () => {
    expect(scenarios.filter(s=>s.id!=='nominal').every(s=>!s.disposition.startsWith('ALLOW'))).toBe(true);
  });
  it('links both entrances and leaves preview out of indexing', () => {
    const eig=readFileSync('apps/web/app/environmental-integrity-governance/page.tsx','utf8');
    expect(eig).toContain('"/atmospheric-integrity-records","#6fe8ff"');
    expect(eig).toContain('href="/atmospheric-integrity-records">Explore Atmospheric Integrity Records');
    const air=readFileSync('apps/web/app/atmospheric-integrity-records/page.tsx','utf8');
    expect(air).toContain('robots: { index: false, follow: false }');
    const exhibitList=air.match(/const exhibitArtwork = \[([\s\S]*?)\] as const;/)?.[1] || '';
    const paths=[...exhibitList.matchAll(/'([^']+\.png)'/g)].map(m=>m[1]);
    expect(paths).toHaveLength(12);
    expect(new Set(paths).size).toBe(12);
    for(const name of paths) expect(readFileSync('apps/web/public/'+name).length).toBeGreaterThan(0);
    expect(readFileSync('apps/web/public/Schools and Environmental Performance.png').length).toBeGreaterThan(0);
  });
});
