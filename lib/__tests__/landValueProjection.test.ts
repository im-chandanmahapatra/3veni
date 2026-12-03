import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateLandProjection,
  formatInrCompact,
  getInfrastructurePhaseForYear,
} from '../landValueProjection';

test('getInfrastructurePhaseForYear maps years to accurate society stages', () => {
  assert.equal(getInfrastructurePhaseForYear(0).id, 'raw-baseline');
  assert.equal(getInfrastructurePhaseForYear(1).id, 'civic-spine');
  assert.equal(getInfrastructurePhaseForYear(2).id, 'civic-spine');
  assert.equal(getInfrastructurePhaseForYear(3).id, 'social-corridor');
  assert.equal(getInfrastructurePhaseForYear(5).id, 'social-corridor');
  assert.equal(getInfrastructurePhaseForYear(8).id, 'mature-society');
  assert.equal(getInfrastructurePhaseForYear(12).id, 'mature-society');
});

test('calculateLandProjection returns zero profit at Year 0 and positive compounding across horizons', () => {
  const yearZero = calculateLandProjection({
    plotAreaSqFt: 4800,
    entryRatePerSqFt: 2000,
    horizonYears: 0,
    scenarioId: 'balanced',
  });
  assert.equal(yearZero.initialInvestmentInr, 9_600_000);
  assert.equal(yearZero.projectedValueInr, 9_600_000);
  assert.equal(yearZero.projectedProfitInr, 0);
  assert.equal(yearZero.multiple, 1);

  const yearEight = calculateLandProjection({
    plotAreaSqFt: 4800,
    entryRatePerSqFt: 2000,
    horizonYears: 8,
    scenarioId: 'balanced',
  });
  assert.ok(yearEight.projectedValueInr > yearEight.initialInvestmentInr * 2.4);
  assert.equal(yearEight.projectedProfitInr, yearEight.projectedValueInr - yearEight.initialInvestmentInr);
  assert.equal(yearEight.activePhase.id, 'mature-society');
  assert.ok(yearEight.timeline.length >= 11);
});

test('corridor scenario outperforms conservative scenario over identical holding period', () => {
  const conservative = calculateLandProjection({
    plotAreaSqFt: 3600,
    entryRatePerSqFt: 2500,
    horizonYears: 6,
    scenarioId: 'conservative',
  });
  const corridor = calculateLandProjection({
    plotAreaSqFt: 3600,
    entryRatePerSqFt: 2500,
    horizonYears: 6,
    scenarioId: 'corridor',
  });

  assert.ok(corridor.projectedProfitInr > conservative.projectedProfitInr);
  assert.ok(corridor.projectedRatePerSqFt > conservative.projectedRatePerSqFt);
});

test('formatInrCompact formats Lakhs and Crores accurately', () => {
  assert.equal(formatInrCompact(7_200_000), '₹72.00 L');
  assert.equal(formatInrCompact(14_500_000), '₹1.45 Cr');
  assert.equal(formatInrCompact(85_000), '₹85,000');
});
