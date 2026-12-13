import { useMemo, useState } from 'react';
import { Sprout, Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { crops } from '../data/crops';
import { CropCard } from '../components/CropCard';
import { PageHeader, EmptyState } from '../components/StatusState';

const CATEGORIES = ['all', 'cereals', 'pulses', 'oilseeds', 'commercial', 'spices', 'vegetables', 'fruits'];
const SEASONS = ['all', 'kharif', 'rabi', 'zaid', 'perennial'];

export function Crops() {
  const { t, lang } = useLanguage();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [season, setSeason] = useState('all');
  const [sortBy, setSortBy] = useState('name_asc');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return crops
      .filter((c) => {
        const matchSearch =
          !q ||
          c.name.en.toLowerCase().includes(q) ||
          c.name.gu.toLowerCase().includes(q) ||
          (c.scientificName || '').toLowerCase().includes(q);
        const matchCat = category === 'all' || c.categoryKey === category;
        const matchSeason = season === 'all' || c.seasons.includes(season);
        return matchSearch && matchCat && matchSeason;
      })
      .sort((a, b) => {
        if (sortBy === 'duration_asc') {
          return (a.durationDays?.min || 999) - (b.durationDays?.min || 999);
        }
        return (a.name[lang] || a.name.en).localeCompare(b.name[lang] || b.name.en);
      });
  }, [search, category, season, sortBy, lang]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 fade-in-up space-y-6">
      <PageHeader
        icon={Sprout}
        title={t('cropsPage.title')}
        subtitle={t('cropsPage.subtitle')}
        badge={`${filtered.length} / ${crops.length}`}
      />

      <div className="km-card p-5 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="relative md:col-span-2">
          <Search className="h-4 w-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            className="km-input pl-10"
            placeholder={t('cropsPage.searchPlaceholder')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          className="km-input"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label={t('cropsPage.categoryFilter')}
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {t('cropsPage.categoryFilter')}: {c === 'all' ? t('common.all') : t(`common.categories.${c}`)}
            </option>
          ))}
        </select>

        <div className="flex gap-2">
          <select
            className="km-input"
            value={season}
            onChange={(e) => setSeason(e.target.value)}
            aria-label={t('cropsPage.seasonFilter')}
          >
            {SEASONS.map((s) => (
              <option key={s} value={s}>
                {s === 'all' ? `${t('cropsPage.seasonFilter')}: ${t('common.all')}` : t(`common.seasons.${s}`)}
              </option>
            ))}
          </select>

          <select
            className="km-input"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label={t('cropsPage.sortLabel')}
          >
            <option value="name_asc">{t('cropsPage.sortNameAsc')}</option>
            <option value="duration_asc">{t('cropsPage.sortDurationAsc')}</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((crop) => (
            <CropCard key={crop.slug} crop={crop} />
          ))}
        </div>
      )}
    </div>
  );
}
