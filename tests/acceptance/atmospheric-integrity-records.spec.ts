import { describe, expect, it } from 'vitest';
import { baseline, calculate, allocateCost, formatElectricityCentsPerPersonHour, scenarios } from '../../apps/web/app/atmospheric-integrity-records/model';
import { readFileSync } from 'node:fs';
describe('AIR educational calculator and entrance', () => {
  it('reconciles the example and energy-to-occupancy coupling', () => {
    const r=calculate(baseline)!;
    expect(r.energy).toBeCloseTo(100.8);
    expect(r.cost).toBeCloseTo(14.112);
    expect(r.personHours).toBe(384);
    expect(r.costPerPersonHour).toBeCloseTo(.03675);
    expect(formatElectricityCentsPerPersonHour(r.costPerPersonHour)).toBe('3.68¢');
    expect(r.cop).toBeCloseTo(2.93);
    expect(r.eer).toBe(10);
    expect(r.kwPerTon).toBeCloseTo(1.2);
  });
  it('avoids false ratios when data denominators are zero', () => {
    const r=calculate({...baseline,kw:0,occupants:0,hours:0})!;
    expect(r.cop).toBeNull(); expect(r.costPerOccupant).toBeNull();
    expect(r.costPerPersonHour).toBeNull();
    expect(formatElectricityCentsPerPersonHour(r.costPerPersonHour)).toBe('Not established');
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
    expect(air).not.toContain('const exhibitArtwork');
    expect(air).not.toContain('air-domain-chapter');
    expect(air.match(/<img\s/g)).toHaveLength(1);
    const hero='apps/web/public/air-showroom/illustrative-air-record.webp';
    expect(readFileSync(hero).subarray(0,4).toString()).toBe('RIFF');
    const ordered=['id="air-record-exhibit"','<AirNarration title="Atmospheric Integrity Record walkthrough"','href="#funding-public-investment"','<FundingExhibits/>','<AirLab/>','id="record"','id="domains"'];
    for(let i=1;i<ordered.length;i++){
      expect(air.indexOf(ordered[i-1])).toBeGreaterThanOrEqual(0);
      expect(air.indexOf(ordered[i])).toBeGreaterThan(air.indexOf(ordered[i-1]));
    }
    expect(air).toContain('1.20 kW/ton');
    expect(air).toContain('99.98% continuity is not gap-free');

  });
});
