import test from 'node:test';
import assert from 'node:assert/strict';
import { crops } from '../src/data/crops.js';
import { diseasesData } from '../src/data/diseases.js';
import { districtsData } from '../src/data/districts.js';
import { recommendCrops } from '../src/utils/recommendation.js';
import { findDiseases } from '../src/utils/diseaseMatching.js';
import {
  calculateProfit,
  calculateSeedQuantity,
  convertLandArea,
  calculateFertilizerQuantity,
  calculateBreakEvenPrice,
  calculatePlantPopulation,
  calculateIrrigationWater,
  calculateDripDischarge,
  calculateIrrigationDuration,
} from '../src/utils/calculators.js';
import { globalSearch } from '../src/utils/search.js';

test('recommendCrops scores and sorts matching crops and excludes incompatible ones', () => {
  const res = recommendCrops(crops, { soil: 'medium_black', season: 'kharif', water: 'medium' }, districtsData);
  assert.ok(res.length > 0);
  assert.ok(res[0].score >= res[res.length - 1].score);
  assert.equal(res.find((c) => c.slug === 'wheat'), undefined); // Rabi-only wheat excluded
});

test('findDiseases matches symptoms and sorts by score', () => {
  const res = findDiseases(diseasesData, 'cotton', ['leaf_curling', 'yellow_leaves', 'stunted_growth']);
  assert.ok(res.length > 0);
  assert.equal(res[0].slug, 'cotton-leaf-curl');
  assert.equal(res[0].score, 100);
});

test('all farming calculators compute accurate values and reject invalid inputs', () => {
  assert.equal(calculateProfit({ landArea: 2, yieldPerUnitArea: 10, sellingPrice: 5000, seedCost: 4000, fertilizerCost: 6000 }).profit, 90000);
  assert.equal(calculateProfit({ landArea: -1, yieldPerUnitArea: 10, sellingPrice: 5000 }), null);

  assert.equal(calculateSeedQuantity({ landArea: 2.5, seedRate: 40 }).seedRequired, 100);
  assert.equal(convertLandArea({ value: 1, unit: 'hectare' }).sq_meter, 10000);
  assert.equal(calculateFertilizerQuantity({ nutrientRequired: 46, nutrientPercentage: 46 }).fertilizerRequired, 100);
  assert.equal(calculateBreakEvenPrice({ totalExpenses: 30000, expectedProduction: 0 }), null);
  assert.equal(calculateBreakEvenPrice({ totalExpenses: 30000, expectedProduction: 15 }).breakEvenPrice, 2000);
  assert.equal(calculatePlantPopulation({ areaSquareMeters: 100, rowSpacingMeters: 1, plantSpacingMeters: 0.5 }).plantPopulation, 200);
  assert.equal(calculateIrrigationWater({ areaSqMeters: 1000, depthMm: 40 }).waterLiters, 40000);
  assert.equal(calculateDripDischarge({ numberOfEmitters: 500, emitterFlowRate: 4 }).totalDischarge, 2000);
  assert.equal(calculateIrrigationDuration({ waterLiters: 40000, totalDischarge: 2000 }).durationHours, 20);
});

test('globalSearch finds bilingual matches in English and Gujarati', () => {
  const enHit = globalSearch('Cotton');
  assert.ok(enHit.total > 0);
  assert.ok(enHit.groups.crops.some((c) => c.id === 'cotton'));

  const guHit = globalSearch('કપાસ');
  assert.ok(guHit.total > 0);
  assert.ok(guHit.groups.crops.some((c) => c.id === 'cotton'));
});
