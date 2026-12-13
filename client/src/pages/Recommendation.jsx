import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sprout, RotateCcw, CheckCircle2, ArrowRight, Droplets, Sun } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { crops } from '../data/crops';
import { districtsData } from '../data/districts';
import { recommendCrops } from '../utils/recommendation';
import { PageHeader, InfoBanner, EmptyState } from '../components/StatusState';
import { SmartImage } from '../components/SmartImage';

const SOILS = ['medium_black', 'deep_black', 'shallow_black', 'alluvial', 'sandy', 'loamy', 'red', 'clay', 'saline'];
const SEASONS = ['kharif', 'rabi', 'zaid'];
const WATERS = ['low', 'medium', 'high'];
const CATEGORIES = ['all', 'cereals', 'pulses', 'oilseeds', 'commercial', 'spices', 'vegetables', 'fruits'];

export function Recommendation() {
  const { t, pick, lang } = useLanguage();
  const [form, setForm] = useState({
    soil: 'medium_black',
    season: 'kharif',
    water: 'medium',
    district: '',
    preferredCategory: 'all',
  });
  const [submitted, setSubmitted] = useState(true);

  const results = submitted ? recommendCrops(crops, form, districtsData) : [];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({ soil: 'medium_black', season: 'kharif', water: 'medium', district: '', preferredCategory: 'all' });
    setSubmitted(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 fade-in-up space-y-6">
      <PageHeader
        icon={Sprout}
        title={t('recPage.title')}
        subtitle={t('recPage.subtitle')}
      />

      <InfoBanner variant="amber">{t('recPage.disclaimer')}</InfoBanner>

      <form onSubmit={handleSubmit} className="km-card p-6 sm:p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <div>
            <label className="km-label" htmlFor="rec-soil">{t('recPage.soilType')}</label>
            <select
              id="rec-soil"
              className="km-input"
              value={form.soil}
              onChange={(e) => setForm({ ...form, soil: e.target.value })}
            >
              {SOILS.map((s) => (
                <option key={s} value={s}>{t(`common.soils.${s}`)}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="km-label" htmlFor="rec-season">{t('recPage.season')}</label>
            <select
              id="rec-season"
              className="km-input"
              value={form.season}
              onChange={(e) => setForm({ ...form, season: e.target.value })}
            >
              {SEASONS.map((s) => (
                <option key={s} value={s}>{t(`common.seasons.${s}`)}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="km-label" htmlFor="rec-water">{t('recPage.water')}</label>
            <select
              id="rec-water"
              className="km-input"
              value={form.water}
              onChange={(e) => setForm({ ...form, water: e.target.value })}
            >
              {WATERS.map((w) => (
                <option key={w} value={w}>{t(`common.water.${w}`)}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="km-label" htmlFor="rec-dist">{t('recPage.district')}</label>
            <select
              id="rec-dist"
              className="km-input"
              value={form.district}
              onChange={(e) => setForm({ ...form, district: e.target.value })}
            >
              <option value="">{t('common.all')}</option>
              {districtsData.map((d) => (
                <option key={d.slug} value={d.name.en}>{pick(d.name)}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="km-label" htmlFor="rec-cat">{t('recPage.category')}</label>
            <select
              id="rec-cat"
              className="km-input"
              value={form.preferredCategory}
              onChange={(e) => setForm({ ...form, preferredCategory: e.target.value })}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c === 'all' ? t('common.all') : t(`common.categories.${c}`)}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button type="submit" className="km-btn-primary">
            <Sprout className="h-5 w-5" />
            {t('recPage.submit')}
          </button>
          <button type="button" onClick={handleReset} className="km-btn-outline">
            <RotateCcw className="h-4 w-4" />
            {t('common.reset')}
          </button>
        </div>
      </form>

      {submitted && (
        results.length === 0 ? (
          <EmptyState message={t('recPage.noMatch')} />
        ) : (
          <div className="space-y-4">
            <h2 className="text-xl font-extrabold text-primary-dark">
              {results.length} {lang === 'gu' ? 'યોગ્ય પાક મળ્યા' : 'Suitable Crops Found'}
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {results.map((item) => (
                <article key={item.slug} className="km-card overflow-hidden flex flex-col sm:flex-row">
                  <div className="sm:w-44 shrink-0 bg-cream">
                    <SmartImage
                      src={item.image}
                      alt={pick(item.name)}
                      className="h-44 sm:h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-xs font-bold text-earth">{pick(item.category)}</div>
                          <h3 className="text-xl font-extrabold text-primary-dark">{pick(item.name)}</h3>
                        </div>
                        <div className="rounded-2xl bg-primary text-white px-3.5 py-2 text-center shrink-0">
                          <div className="text-2xl font-extrabold leading-none">{item.score}</div>
                          <div className="text-[10px] font-bold">/ 100</div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5 my-2">
                        {item.seasons.map((s) => (
                          <span key={s} className="km-badge bg-amber-50 text-amber-800">
                            <Sun className="h-3 w-3" /> {t(`common.seasons.${s}`)}
                          </span>
                        ))}
                        <span className="km-badge bg-sky-50 text-sky-800">
                          <Droplets className="h-3 w-3" /> {t(`common.water.${item.waterRequirement}`)}
                        </span>
                      </div>

                      <ul className="mt-2 space-y-1 text-xs text-gray-700">
                        {(item.reasons[lang] || item.reasons.en).map((r, i) => (
                          <li key={i} className="flex items-center gap-1.5">
                            <CheckCircle2 className="h-3.5 w-3.5 text-secondary shrink-0" />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link to={`/crops/${item.slug}`} className="km-btn-secondary py-2 text-xs self-start">
                      {t('common.viewDetails')} <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )
      )}
    </div>
  );
}
