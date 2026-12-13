const WATER_LEVELS = { low: 1, medium: 2, high: 3 };

const SOIL_ALIASES = {
  black: ['black', 'medium_black', 'deep_black', 'shallow_black'],
  medium_black: ['medium_black', 'black', 'deep_black'],
  deep_black: ['deep_black', 'black', 'medium_black'],
  shallow_black: ['shallow_black', 'black', 'medium_black'],
  alluvial: ['alluvial', 'loamy'],
  loamy: ['loamy', 'alluvial'],
  clay: ['clay', 'deep_black', 'black'],
  sandy: ['sandy'],
  red: ['red'],
  saline: ['saline'],
  alkaline: ['alkaline'],
};

/**
 * Pure JavaScript rule-based crop recommendation engine:
 * - Soil compatibility: 40 points
 * - Season compatibility: 35 points
 * - Water compatibility: 25 points
 * Excludes crops incompatible with selected soil, season, or water availability.
 * Optional filters (district, preferredCategory) genuinely filter/rank when provided.
 */
export function recommendCrops(crops, input, districts = []) {
  const { soil, season, water, district = '', preferredCategory = '' } = input;
  if (!soil || !season || !water) return [];

  const acceptedSoils = SOIL_ALIASES[soil] || [soil];

  // Resolve district agro-climatic zones if district is provided
  let districtZones = [];
  if (district) {
    const dObj = districts.find(
      (d) =>
        d.slug === district.toLowerCase() ||
        d.name?.en?.toLowerCase() === district.toLowerCase()
    );
    if (dObj?.agroClimaticZones) districtZones = dObj.agroClimaticZones;
  }

  return crops
    .filter((crop) => {
      const soilOk = crop.soilTypes.some((s) => acceptedSoils.includes(s));
      const seasonOk = crop.seasons.includes(season) || crop.seasons.includes('perennial');
      const waterOk = WATER_LEVELS[crop.waterRequirement] <= WATER_LEVELS[water];
      const catOk = !preferredCategory || preferredCategory === 'all' || crop.categoryKey === preferredCategory;
      const districtOk =
        !district ||
        (crop.majorDistricts || []).some((d) => d.toLowerCase() === district.toLowerCase()) ||
        (crop.agroClimaticZones || []).some((z) => districtZones.includes(z));

      return soilOk && seasonOk && waterOk && catOk && districtOk;
    })
    .map((crop) => {
      const exactSoil = crop.soilTypes.includes(soil);
      const soilScore = exactSoil ? (crop.soilTypes[0] === soil ? 40 : 35) : 30;
      const seasonScore = crop.seasons.includes(season) ? 35 : 28;
      const waterScore = crop.waterRequirement === water ? 25 : 15;
      const score = soilScore + seasonScore + waterScore;

      const reasonsEn = [
        `Soil compatibility: ${soilScore}/40`,
        `Season compatibility: ${seasonScore}/35`,
        `Water compatibility: ${waterScore}/25`,
      ];
      const reasonsGu = [
        `જમીન અનુકૂળતા: ${soilScore}/40`,
        `ઋતુ અનુકૂળતા: ${seasonScore}/35`,
        `પાણી અનુકૂળતા: ${waterScore}/25`,
      ];

      if (district) {
        reasonsEn.push(`Suited to ${district} district / agro-climatic zone`);
        reasonsGu.push(`${district} જિલ્લા / વિસ્તાર માટે અનુકૂળ`);
      }

      return {
        ...crop,
        score,
        breakdown: { soilScore, seasonScore, waterScore },
        reasons: { en: reasonsEn, gu: reasonsGu },
      };
    })
    .sort((a, b) => b.score - a.score || a.name.en.localeCompare(b.name.en));
}
