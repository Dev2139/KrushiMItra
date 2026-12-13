export const AREA_TO_SQ_METER = {
  sq_meter: 1,
  sq_foot: 0.09290304,
  acre: 4046.8564224,
  hectare: 10000,
};

function pos(v) {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : null;
}

function nonNeg(v) {
  const n = Number(v === '' || v === undefined ? 0 : v);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

export function calculateIrrigationWater({ areaSqMeters, depthMm }) {
  const a = pos(areaSqMeters);
  const d = pos(depthMm);
  if (!a || !d) return null;
  const waterLiters = a * d;
  return {
    areaSqMeters: a,
    depthMm: d,
    waterLiters: Number(waterLiters.toFixed(2)),
    cubicMeters: Number((waterLiters / 1000).toFixed(3)),
  };
}

export function calculateDripDischarge({ numberOfEmitters, emitterFlowRate }) {
  const n = pos(numberOfEmitters);
  const r = pos(emitterFlowRate);
  if (!n || !r) return null;
  return {
    totalDischarge: Number((n * r).toFixed(2)),
  };
}

export function calculateIrrigationDuration({ waterLiters, totalDischarge }) {
  const w = pos(waterLiters);
  const d = pos(totalDischarge);
  if (!w || !d) return null;
  const durationHours = w / d;
  return {
    durationHours: Number(durationHours.toFixed(2)),
    durationMinutes: Number((durationHours * 60).toFixed(1)),
  };
}

export function calculateProfit({
  landArea,
  yieldPerUnitArea,
  sellingPrice,
  seedCost = 0,
  fertilizerCost = 0,
  labourCost = 0,
  irrigationCost = 0,
  otherCost = 0,
}) {
  const area = pos(landArea);
  const ypu = nonNeg(yieldPerUnitArea);
  const price = nonNeg(sellingPrice);
  const costs = [seedCost, fertilizerCost, labourCost, irrigationCost, otherCost].map(nonNeg);
  if (!area || ypu === null || price === null || costs.some((c) => c === null)) return null;

  const production = area * ypu;
  const revenue = production * price;
  const totalExpenses = costs.reduce((s, c) => s + c, 0);
  const profit = revenue - totalExpenses;
  const margin = revenue > 0 ? (profit / revenue) * 100 : 0;

  return {
    production: Number(production.toFixed(2)),
    revenue: Number(revenue.toFixed(2)),
    totalExpenses: Number(totalExpenses.toFixed(2)),
    profit: Number(profit.toFixed(2)),
    margin: Number(margin.toFixed(2)),
    isProfit: profit >= 0,
  };
}

export function calculateSeedQuantity({ landArea, seedRate }) {
  const a = pos(landArea);
  const r = pos(seedRate);
  if (!a || !r) return null;
  return {
    seedRequired: Number((a * r).toFixed(2)),
  };
}

export function convertLandArea({ value, unit, vighaSqMeters = null }) {
  const v = pos(value);
  if (!v) return null;
  let sqMeters;
  if (unit === 'vigha') {
    const vf = pos(vighaSqMeters);
    if (!vf) return null;
    sqMeters = v * vf;
  } else if (AREA_TO_SQ_METER[unit]) {
    sqMeters = v * AREA_TO_SQ_METER[unit];
  } else {
    return null;
  }

  const res = {
    sq_meter: Number(sqMeters.toFixed(2)),
    sq_foot: Number((sqMeters / AREA_TO_SQ_METER.sq_foot).toFixed(2)),
    acre: Number((sqMeters / AREA_TO_SQ_METER.acre).toFixed(4)),
    hectare: Number((sqMeters / AREA_TO_SQ_METER.hectare).toFixed(4)),
  };
  if (pos(vighaSqMeters)) {
    res.vigha = Number((sqMeters / pos(vighaSqMeters)).toFixed(4));
  }
  return res;
}

export function calculateFertilizerQuantity({ nutrientRequired, nutrientPercentage }) {
  const req = pos(nutrientRequired);
  const pct = pos(nutrientPercentage);
  if (!req || !pct || pct > 100) return null;
  return {
    fertilizerRequired: Number((req / (pct / 100)).toFixed(2)),
  };
}

export function calculateBreakEvenPrice({ totalExpenses, expectedProduction }) {
  const exp = nonNeg(totalExpenses);
  const prod = pos(expectedProduction);
  if (exp === null || !prod) return null;
  return {
    breakEvenPrice: Number((exp / prod).toFixed(2)),
  };
}

export function calculatePlantPopulation({ areaSquareMeters, rowSpacingMeters, plantSpacingMeters }) {
  const a = pos(areaSquareMeters);
  const r = pos(rowSpacingMeters);
  const p = pos(plantSpacingMeters);
  if (!a || !r || !p) return null;
  return {
    plantPopulation: Math.floor(a / (r * p)),
  };
}

export function formatINR(num) {
  if (!Number.isFinite(Number(num))) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(num));
}
