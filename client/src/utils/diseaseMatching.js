export const SYMPTOM_CATALOG = [
  { id: 'yellow_leaves', en: 'Yellow leaves', gu: 'પીળા પાન' },
  { id: 'brown_spots', en: 'Brown spots on leaves', gu: 'પાન પર કથ્થઈ ડાઘ' },
  { id: 'white_powder', en: 'White powder / cottony coating', gu: 'પાન પર સફેદ પાવડર / રૂ જેવું આવરણ' },
  { id: 'wilting', en: 'Wilting / drooping plant', gu: 'છોડ મુરઝાઈ જવો' },
  { id: 'leaf_curling', en: 'Leaf curling / twisting', gu: 'પાન વળી જવા' },
  { id: 'root_damage', en: 'Root damage / rot', gu: 'મૂળને નુકસાન / સડો' },
  { id: 'stunted_growth', en: 'Stunted growth', gu: 'છોડની વૃદ્ધિ અટકવી' },
  { id: 'holes_in_leaves', en: 'Holes in leaves', gu: 'પાનમાં કાણાં પડવા' },
  { id: 'sticky_residue', en: 'Sticky residue / honeydew', gu: 'ચીકણો પદાર્થ' },
  { id: 'stem_rot', en: 'Soft or dark stem rot', gu: 'થડનો સડો' },
  { id: 'fruit_boll_damage', en: 'Damage on pod / boll / fruit', gu: 'ફળ / ઝીંડવા / પોપટાને નુકસાન' },
  { id: 'rust_pustules', en: 'Orange-brown powdery streaks', gu: 'નારંગી-કથ્થઈ ગેરુ જેવા ડાઘ' },
];

export const PLANT_PARTS = [
  { id: 'all', en: 'Any plant part', gu: 'કોઈપણ ભાગ' },
  { id: 'leaf', en: 'Leaf', gu: 'પાન' },
  { id: 'stem', en: 'Stem / Stalk', gu: 'થડ / ડાળી' },
  { id: 'root', en: 'Root', gu: 'મૂળ' },
  { id: 'flower', en: 'Flower / Earhead', gu: 'ફૂલ / ડૂંડું' },
  { id: 'fruit', en: 'Fruit / Pod / Boll', gu: 'ફળ / શીંગ / ઝીંડવું' },
];

/**
 * Pure JavaScript symptom-based disease & pest matcher.
 * Never claims confirmed diagnosis or diagnostic accuracy.
 */
export function findDiseases(diseases, cropId, selectedSymptoms, plantPart = 'all') {
  if (!Array.isArray(selectedSymptoms) || selectedSymptoms.length === 0) return [];

  return diseases
    .filter((disease) => {
      const cropOk = !cropId || cropId === 'all' || (disease.affectedCrops || []).includes(cropId);
      const partOk =
        !plantPart ||
        plantPart === 'all' ||
        (disease.affectedPlantParts || []).includes(plantPart);
      return cropOk && partOk;
    })
    .map((disease) => {
      const matchedSymptoms = selectedSymptoms.filter((s) => (disease.symptoms || []).includes(s));
      const unionSize = new Set([...selectedSymptoms, ...(disease.symptoms || [])]).size;
      const score = unionSize > 0 ? Math.round((matchedSymptoms.length / unionSize) * 100) : 0;

      return {
        ...disease,
        matchedSymptoms,
        score,
      };
    })
    .filter((d) => d.score > 0)
    .sort((a, b) => b.score - a.score || b.matchedSymptoms.length - a.matchedSymptoms.length);
}
