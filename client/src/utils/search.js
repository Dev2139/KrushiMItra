import { crops } from '../data/crops.js';
import { diseasesData } from '../data/diseases.js';
import { soilsData } from '../data/soils.js';
import { fertilizersData } from '../data/fertilizers.js';
import { articlesData } from '../data/articles.js';
import { governmentSchemesData } from '../data/schemes.js';

function matches(text, q) {
  return String(text || '').toLowerCase().includes(q);
}

/**
 * Searches across all local agricultural datasets in both English and Gujarati.
 */
export function globalSearch(rawQuery) {
  const q = String(rawQuery || '').trim().toLowerCase();
  if (!q) return { query: '', total: 0, groups: {} };

  const cropHits = crops
    .filter(
      (c) =>
        matches(c.name?.en, q) ||
        matches(c.name?.gu, q) ||
        matches(c.scientificName, q) ||
        matches(c.category?.en, q) ||
        matches(c.category?.gu, q)
    )
    .slice(0, 6)
    .map((c) => ({ id: c.slug, title: c.name, subtitle: c.category, to: `/crops/${c.slug}` }));

  const diseaseHits = diseasesData
    .filter(
      (d) =>
        matches(d.name?.en, q) ||
        matches(d.name?.gu, q) ||
        matches(d.scientificName, q) ||
        matches(d.causes?.en, q) ||
        matches(d.causes?.gu, q)
    )
    .slice(0, 6)
    .map((d) => ({ id: d.slug, title: d.name, subtitle: d.causes, to: `/diseases/${d.slug}` }));

  const soilHits = soilsData
    .filter((s) => matches(s.name?.en, q) || matches(s.name?.gu, q) || matches(s.gujaratRegions?.en, q))
    .slice(0, 5)
    .map((s) => ({ id: s.slug, title: s.name, subtitle: s.waterRetention, to: '/soil' }));

  const fertHits = fertilizersData
    .filter((f) => matches(f.name?.en, q) || matches(f.name?.gu, q) || matches(f.roleInPlantGrowth?.en, q))
    .slice(0, 5)
    .map((f) => ({ id: f.slug, title: f.name, subtitle: f.roleInPlantGrowth, to: '/fertilizers' }));

  const articleHits = articlesData
    .filter(
      (a) =>
        matches(a.title?.en, q) ||
        matches(a.title?.gu, q) ||
        matches(a.summary?.en, q) ||
        matches(a.summary?.gu, q)
    )
    .slice(0, 6)
    .map((a) => ({ id: a.slug, title: a.title, subtitle: a.categoryLabel, to: `/knowledge/${a.slug}` }));

  const schemeHits = governmentSchemesData
    .filter(
      (s) =>
        matches(s.name?.en, q) ||
        matches(s.name?.gu, q) ||
        matches(s.description?.en, q) ||
        matches(s.shortName, q)
    )
    .slice(0, 5)
    .map((s) => ({ id: s.slug, title: s.name, subtitle: s.category, to: '/schemes' }));

  const groups = {
    crops: cropHits,
    diseases: diseaseHits,
    soils: soilHits,
    fertilizers: fertHits,
    articles: articleHits,
    schemes: schemeHits,
  };

  const total = Object.values(groups).reduce((sum, arr) => sum + arr.length, 0);
  return { query: q, total, groups };
}
