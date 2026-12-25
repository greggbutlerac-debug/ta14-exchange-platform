import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { fundingExhibits } from '../../apps/web/app/atmospheric-integrity-records/fundingExhibits';
import { annualExample, deliveryMetrics, evidence, fundingScenarios, illustrativeDelivery, reconcileFunding } from '../../apps/web/app/atmospheric-integrity-records/fundingModel';

describe('AIR illustrative public investment reconciliation',()=>{
  it('reconciles the award, expenditure and conditional gap in integer cents',()=>{
    const r=reconcileFunding(annualExample)!;
    expect(r.documented).toBe(48500000);
    expect(r.balance).toBe(1500000);
    expect(r.remediation).toBe(13500000);
    expect(r.gap).toBe(12000000);
    expect(r.gapWithoutAwardReuse).toBe(13500000);
    expect(r.documentedShare).toBe(97);
  });
  it('does not double count expenditure, restricted balances or committed corrective funds',()=>{
    const r=reconcileFunding({...annualExample,unsubstantiated:200000,restrictedBalance:500000,otherCommittedFunding:1000000})!;
    expect(r.documented).toBe(48500000);
    expect(r.totalSpent).toBe(48700000);
    expect(r.potentiallyAvailable).toBe(800000);
    expect(r.gap).toBe(11700000);
    expect(r.gapWithoutAwardReuse).toBe(12500000);
    expect(reconcileFunding({...annualExample,restrictedBalance:2000000})).toBeNull();
  });
  it('preserves overrun, floors gaps at zero and rejects invalid amounts',()=>{
    const r=reconcileFunding({...annualExample,award:40000000})!;
    expect(r.overspend).toBe(8500000);
    expect(r.unspent).toBe(0);
    expect(r.gap).toBe(13500000);
    expect(reconcileFunding({...annualExample,otherCommittedFunding:20000000})?.gap).toBe(0);
    expect(reconcileFunding({...annualExample,award:-1})).toBeNull();
    expect(reconcileFunding({...annualExample,electricity:0.1})).toBeNull();
    expect(reconcileFunding({...annualExample,award:NaN})).toBeNull();
  });
  it('couples electricity, tariff, thermal delivery and occupancy without mistaking coverage for achievement',()=>{
    const d=deliveryMetrics(annualExample.electricity);
    expect(d.electricityCost).toBe(88800);
    expect(d.electricityCostPerPersonHour).toBeCloseTo(.037);
    expect(d.seasonalThermalInputRatio).toBe(3);
    expect(d.meterLedgerDifference).toBe(0);
    expect(deliveryMetrics(annualExample.electricity+100).meterLedgerDifference).toBe(-100);
    expect(d.coverage).toBe(95);
    expect(illustrativeDelivery.achievedPersonHours+illustrativeDelivery.notAchievedPersonHours).toBe(illustrativeDelivery.coveredPersonHours);
    expect(illustrativeDelivery.coveredPersonHours+illustrativeDelivery.notEstablishedPersonHours).toBe(illustrativeDelivery.personHours);
  });
  it('treats exception scenarios as non-approvals and all blocked evidence as explicit',()=>{
    for(const scenario of fundingScenarios){
      expect(scenario.disposition).not.toContain('APPROVED');
      for(const id of scenario.blocked) expect(evidence.some(e=>e.id===id)).toBe(true);
      if(scenario.id!=='complete') expect(scenario.blocked.length).toBeGreaterThan(0);
    }
  });
});

describe('AIR public investment teaching exhibits',()=>{
  it('renders each artwork before its own narration and the learning transitions',()=>{
    const component=readFileSync('apps/web/app/atmospheric-integrity-records/FundingExhibitGallery.tsx','utf8');
    expect(component.match(/<img\s/g)).toHaveLength(1);
    expect(component.indexOf('<img ')).toBeLessThan(component.indexOf('<AirNarration '));
    expect(component.indexOf('<AirNarration ')).toBeLessThan(component.indexOf('What we just learned'));
    expect(component.indexOf('What we just learned')).toBeLessThan(component.indexOf('What we are about to learn'));
    const lab=readFileSync('apps/web/app/atmospheric-integrity-records/AirLab.tsx','utf8');
    expect(lab.indexOf('<FundingLab/>')).toBeLessThan(lab.indexOf('id="economics"'));
  });
  it('preserves exactly the approved five owner-uploaded images in teaching order',()=>{
    expect(fundingExhibits.map(e=>e.file)).toEqual([
      'Public investment powers accountable infrastructure (1).png',
      'Traceable funding to equipment.png',
      'Classroom HVAC measurement cross-section.png',
      'Independent verification of atmospheric outcomes.png',
      'Evidence-Backed Infrastructure Investment Exhibit.png',
    ]);
    expect(new Set(fundingExhibits.map(e=>e.id)).size).toBe(5);
    for(const exhibit of fundingExhibits){
      expect(exhibit.alt.length).toBeGreaterThan(30);
      expect(exhibit.narration.length).toBeGreaterThan(100);
      expect(exhibit.learned.length).toBeGreaterThan(30);
      expect(exhibit.next.length).toBeGreaterThan(30);
      const artwork=readFileSync('apps/web/public/'+exhibit.file);
      expect(artwork.subarray(0,8).toString('hex')).toBe('89504e470d0a1a0a');
    }
  });
});
