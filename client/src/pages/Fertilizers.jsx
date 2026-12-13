import { useMemo, useState } from 'react';
import { Beaker, Search, AlertTriangle, Leaf } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { fertilizersData } from '../data/fertilizers';
import { nutrientsData } from '../data/nutrients';
import { SYMPTOM_CATALOG } from '../utils/diseaseMatching';
import { PageHeader, InfoBanner, EmptyState } from '../components/StatusState';

export function Fertilizers() {
  const { t, pick, lang } = useLanguage();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [selectedSym, setSelectedSym] = useState('yellow_leaves');

  const filteredFert = useMemo(() => {
    const q = search.trim().toLowerCase();
    return fertilizersData.filter((f) => {
      const catOk = category === 'all' || f.category === category;
      const qOk =
        !q ||
        f.name.en.toLowerCase().includes(q) ||
        f.name.gu.toLowerCase().includes(q) ||
        f.roleInPlantGrowth.en.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [search, category]);

  const matchingNutrients = useMemo(() => {
    return nutrientsData.filter((n) => (n.symptomIds || []).includes(selectedSym));
  }, [selectedSym]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 fade-in-up space-y-8">
      <PageHeader icon={Beaker} title={t('fertPage.title')} subtitle={t('fertPage.subtitle')} />

      <InfoBanner variant="amber">
        <strong>{t('fertPage.soilTestNote')}</strong>
      </InfoBanner>

      {/* Nutrient Deficiency Finder */}
      <section className="km-card p-6 sm:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold text-primary-dark flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-600" />
            {t('fertPage.deficiencyTitle')}
          </h2>
          <select
            className="km-input sm:w-72"
            value={selectedSym}
            onChange={(e) => setSelectedSym(e.target.value)}
            aria-label="Deficiency symptom"
          >
            {SYMPTOM_CATALOG.filter((s) =>
              ['yellow_leaves', 'stunted_growth', 'leaf_curling', 'brown_spots', 'root_damage'].includes(s.id)
            ).map((s) => (
              <option key={s.id} value={s.id}>{pick(s)}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
          {matchingNutrients.map((n) => (
            <div key={n.slug} className="rounded-2xl bg-cream p-4 border border-amber-200/70 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-primary text-base">{pick(n.name)}</h3>
                <span className="km-badge bg-primary text-white">{n.symbol}</span>
              </div>
              <p className="text-xs text-gray-600">{pick(n.roleInPlant)}</p>
              <ul className="list-disc list-inside text-xs text-gray-800 space-y-1">
                {(n.deficiencySymptoms?.[lang] || n.deficiencySymptoms?.en || []).map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
              <div className="text-xs text-emerald-800 font-semibold flex items-center gap-1 pt-1">
                <Leaf className="h-3.5 w-3.5" />
                {(n.organicSources?.[lang] || n.organicSources?.en || []).join(', ')}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Search & Filter Fertilizers */}
      <div className="km-card p-5 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            className="km-input pl-10"
            placeholder={t('fertPage.searchPlaceholder')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            ['all', t('common.all')],
            ['chemical', lang === 'gu' ? 'રાસાયણિક' : 'Chemical'],
            ['organic', lang === 'gu' ? 'સેન્દ્રિય' : 'Organic'],
            ['biofertilizer', lang === 'gu' ? 'જૈવિક' : 'Biofertilizer'],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setCategory(key)}
              className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition ${
                category === key ? 'bg-primary text-white' : 'bg-cream text-gray-700 hover:bg-light-green'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {filteredFert.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
          {filteredFert.map((item) => (
            <article key={item.slug} className="km-card p-6 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-lg font-extrabold text-primary-dark">{pick(item.name)}</h3>
                {item.symbol && <span className="km-badge bg-light-green text-primary">{item.symbol}</span>}
              </div>
              <p className="text-gray-700">{pick(item.roleInPlantGrowth)}</p>
              {item.compositionNote?.en && (
                <div className="text-xs font-semibold text-earth bg-amber-50 rounded-lg px-3 py-2">
                  {pick(item.compositionNote)}
                </div>
              )}
              <ul className="list-disc list-inside text-xs sm:text-sm text-gray-700 space-y-1">
                {(item.safeUsagePrinciples?.[lang] || item.safeUsagePrinciples?.en || []).map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
