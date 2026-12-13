import { useState } from 'react';
import { Calendar as CalendarIcon, Sprout, Tractor, ShieldCheck, CloudSun } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { seasonalActivitiesData } from '../data/calendar';
import { PageHeader } from '../components/StatusState';

const SEASON_STYLE = {
  kharif: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  rabi: 'bg-sky-100 text-sky-900 border-sky-300',
  zaid: 'bg-amber-100 text-amber-900 border-amber-300',
};

export function Calendar() {
  const { t, pick, lang } = useLanguage();
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [seasonFilter, setSeasonFilter] = useState('all');

  const visibleMonths =
    seasonFilter === 'all'
      ? seasonalActivitiesData
      : seasonalActivitiesData.filter((m) => m.season === seasonFilter);

  const active =
    visibleMonths.find((m) => m.monthNumber === selectedMonth) || visibleMonths[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 fade-in-up space-y-6">
      <PageHeader icon={CalendarIcon} title={t('calPage.title')} subtitle={t('calPage.subtitle')} />

      <div className="flex flex-wrap gap-2">
        {['all', 'kharif', 'rabi', 'zaid'].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSeasonFilter(s)}
            className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition ${
              seasonFilter === s
                ? 'bg-primary text-white shadow-sm'
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-light-green'
            }`}
          >
            {s === 'all' ? t('common.all') : t(`common.seasons.${s}`)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
        {visibleMonths.map((m) => {
          const isSelected = m.monthNumber === active?.monthNumber;
          return (
            <button
              key={m.monthNumber}
              type="button"
              onClick={() => setSelectedMonth(m.monthNumber)}
              className={`rounded-2xl border-2 p-3 text-center transition ${
                isSelected
                  ? 'border-primary bg-primary text-white shadow-md'
                  : `${SEASON_STYLE[m.season]} hover:shadow-sm`
              }`}
            >
              <div className="text-[11px] font-bold opacity-80">{m.monthNumber}</div>
              <div className="text-sm font-extrabold truncate">{pick(m.monthName)}</div>
            </button>
          );
        })}
      </div>

      {active && (
        <section className="km-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-green-900/10 pb-4">
            <div>
              <span className={`km-badge mb-2 ${SEASON_STYLE[active.season]}`}>
                {pick(active.seasonLabel)}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-primary-dark">
                {pick(active.monthName)}
              </h2>
              <p className="mt-1 text-sm sm:text-base text-gray-600">{pick(active.summary)}</p>
            </div>
            <div className="rounded-xl bg-cream p-3.5 text-xs sm:text-sm text-gray-700 flex items-start gap-2 max-w-xs border border-green-900/10">
              <CloudSun className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
              <div>{pick(active.weatherNote)}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
            <div className="rounded-2xl bg-light-green/50 p-5 border border-green-200">
              <h3 className="font-bold text-primary flex items-center gap-2 mb-2">
                <Sprout className="h-5 w-5" />
                {lang === 'gu' ? 'વાવેતરના પાકો' : 'Sowing Activities'}
              </h3>
              <div className="flex flex-wrap gap-2">
                {(active.sowingCrops?.[lang] || active.sowingCrops?.en || []).map((c, i) => (
                  <span key={i} className="km-badge bg-white text-primary">{c}</span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-amber-50 p-5 border border-amber-200">
              <h3 className="font-bold text-earth flex items-center gap-2 mb-2">
                <Tractor className="h-5 w-5" />
                {lang === 'gu' ? 'લણણીના પાકો' : 'Harvesting Activities'}
              </h3>
              <div className="flex flex-wrap gap-2">
                {(active.harvestingCrops?.[lang] || active.harvestingCrops?.en || []).map((c, i) => (
                  <span key={i} className="km-badge bg-white text-earth">{c}</span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-cream p-5">
              <h3 className="font-bold text-ink mb-2">
                {lang === 'gu' ? 'ખેતી અને સિંચાઈ પ્રવૃત્તિઓ' : 'Farming & Irrigation Activities'}
              </h3>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                {(active.activities?.[lang] || active.activities?.en || []).map((a, i) => <li key={i}>{a}</li>)}
              </ul>
            </div>

            <div className="rounded-2xl bg-sky-50/70 p-5 border border-sky-200">
              <h3 className="font-bold text-sky-900 flex items-center gap-2 mb-2">
                <ShieldCheck className="h-5 w-5" />
                {lang === 'gu' ? 'પાક રક્ષણ અને સાવચેતી' : 'Crop Protection Tips'}
              </h3>
              <ul className="list-disc list-inside space-y-1 text-sky-900/90">
                {(active.cropProtectionTips?.[lang] || active.cropProtectionTips?.en || []).map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
