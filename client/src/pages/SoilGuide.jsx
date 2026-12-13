import { useState } from 'react';
import { Layers, FlaskConical, Droplets, MapPin, GitCompare } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { soilsData } from '../data/soils';
import { PageHeader } from '../components/StatusState';
import { SmartImage } from '../components/SmartImage';

export function SoilGuide() {
  const { t, pick, lang } = useLanguage();
  const [ph, setPh] = useState(7.0);
  const [soilA, setSoilA] = useState(soilsData[1]?.slug || 'medium_black');
  const [soilB, setSoilB] = useState(soilsData[4]?.slug || 'sandy');

  const phStatus =
    ph < 7
      ? {
          label: t('soilPage.acidic'),
          color: 'bg-orange-100 text-orange-900',
          tip:
            lang === 'gu'
              ? 'pH 7 થી ઓછો એટલે એસિડિક જમીન. ખૂબ ઓછો pH (<5.5) હોય તો જમીન ચકાસણી મુજબ ચૂનાયુક્ત સુધારણા ઉપયોગી થાય છે.'
              : 'pH below 7 is acidic. Very low pH (<5.5) can restrict nutrient availability; consult a Soil Health Card test.',
        }
      : ph === 7
      ? {
          label: t('soilPage.neutral'),
          color: 'bg-light-green text-primary-dark',
          tip:
            lang === 'gu'
              ? 'pH 7 તટસ્થ અને મોટાભાગના પાકો માટે ઉત્તમ સ્થિતિ છે. જમીનમાં સેન્દ્રિય તત્વો જાળવી રાખો.'
              : 'pH 7 is neutral and ideal for most Gujarat crops. Maintain organic matter to sustain balance.',
        }
      : {
          label: t('soilPage.alkaline'),
          color: 'bg-sky-100 text-sky-900',
          tip:
            lang === 'gu'
              ? 'pH 7 થી વધુ એટલે ક્ષારીય/આલ્કલાઈન જમીન. ઊંચો pH (>8.5) હોય તો લોહ અને ઝીંકની ઉણપ થઈ શકે — સેન્દ્રિય ખાતર અને ચકાસણી જરૂરી.'
              : 'pH above 7 is alkaline. High pH (>8.5) can lock micronutrients like iron & zinc; add organic matter & test soil.',
        };

  const s1 = soilsData.find((s) => s.slug === soilA) || soilsData[0];
  const s2 = soilsData.find((s) => s.slug === soilB) || soilsData[1];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 fade-in-up space-y-8">
      <PageHeader icon={Layers} title={t('soilPage.title')} subtitle={t('soilPage.subtitle')} />

      {/* Interactive pH Slider 0 - 14 */}
      <section className="km-card p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <FlaskConical className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-extrabold text-primary-dark">{t('soilPage.phTitle')}</h2>
          </div>
          <span className={`km-badge text-sm px-4 py-1.5 ${phStatus.color}`}>
            pH {ph.toFixed(1)} — {phStatus.label}
          </span>
        </div>

        <div className="relative pt-2 pb-1">
          <div
            className="h-8 w-full rounded-full shadow-inner"
            style={{
              background:
                'linear-gradient(90deg, #DC2626 0%, #F97316 28%, #FACC15 43%, #22C55E 50%, #0EA5E9 70%, #4F46E5 100%)',
            }}
          />
          <div
            className="absolute top-0 h-12 w-1.5 -translate-x-1/2 rounded-full bg-ink shadow ring-2 ring-white transition-all"
            style={{ left: `${(ph / 14) * 100}%` }}
          />
        </div>

        <input
          type="range"
          min="0"
          max="14"
          step="0.5"
          value={ph}
          onChange={(e) => setPh(Number(e.target.value))}
          aria-label="Soil pH slider"
          className="w-full mt-3 accent-primary cursor-pointer"
        />
        <div className="flex justify-between text-xs font-bold text-gray-600 mt-1">
          <span>0 ({t('soilPage.acidic')})</span>
          <span>7 ({t('soilPage.neutral')})</span>
          <span>14 ({t('soilPage.alkaline')})</span>
        </div>
        <p className="mt-4 text-sm text-gray-700 bg-cream rounded-xl p-3.5">{phStatus.tip}</p>
      </section>

      {/* Side-by-Side Soil Comparison */}
      <section className="km-card p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2">
          <GitCompare className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-extrabold text-primary-dark">{t('soilPage.compareTitle')}</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="km-label" htmlFor="soil-a">{t('soilPage.soilA')}</label>
            <select id="soil-a" className="km-input" value={soilA} onChange={(e) => setSoilA(e.target.value)}>
              {soilsData.map((s) => (
                <option key={s.slug} value={s.slug}>{pick(s.name)}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="km-label" htmlFor="soil-b">{t('soilPage.soilB')}</label>
            <select id="soil-b" className="km-input" value={soilB} onChange={(e) => setSoilB(e.target.value)}>
              {soilsData.map((s) => (
                <option key={s.slug} value={s.slug}>{pick(s.name)}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          {[s1, s2].map((s, idx) => (
            <div key={idx} className="rounded-2xl bg-cream p-5 border border-green-900/10 space-y-2">
              <h3 className="text-lg font-extrabold text-primary">{pick(s.name)}</h3>
              <div><strong>{lang === 'gu' ? 'બંધારણ:' : 'Texture:'}</strong> {pick(s.texture)}</div>
              <div><strong>{lang === 'gu' ? 'પાણી સંગ્રહ:' : 'Water Retention:'}</strong> {pick(s.waterRetention)}</div>
              <div><strong>{lang === 'gu' ? 'નિતાર:' : 'Drainage:'}</strong> {pick(s.drainage)}</div>
              <div><strong>pH:</strong> {s.typicalPh.min}–{s.typicalPh.max}</div>
              <div>
                <strong>{lang === 'gu' ? 'યોગ્ય પાકો:' : 'Suitable Crops:'}</strong>{' '}
                {(s.suitableCrops?.[lang] || s.suitableCrops?.en || []).join(', ')}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* All Soil Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {soilsData.map((soil) => (
          <article key={soil.slug} className="km-card overflow-hidden flex flex-col">
            <div className="relative h-44 bg-cream">
              <SmartImage src={soil.image} alt={pick(soil.name)} className="h-full w-full object-cover" />
              <div className="absolute bottom-3 left-3 flex gap-2">
                <span className="km-badge bg-white/95 text-primary shadow-sm">
                  <Droplets className="h-3.5 w-3.5 text-sky-600" />
                  {t(`common.water.${soil.waterRetentionLevel}`)}
                </span>
                <span className="km-badge bg-white/95 text-earth shadow-sm">
                  pH {soil.typicalPh.min}–{soil.typicalPh.max}
                </span>
              </div>
            </div>
            <div className="p-6 space-y-3 text-sm flex-1">
              <h3 className="text-xl font-extrabold text-primary-dark">{pick(soil.name)}</h3>
              <p className="text-xs font-semibold text-gray-500 flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" /> {pick(soil.gujaratRegions)}
              </p>
              <p className="text-gray-700">{pick(soil.waterRetention)}</p>
              <div className="flex flex-wrap gap-1.5">
                {(soil.suitableCrops?.[lang] || soil.suitableCrops?.en || []).map((c, i) => (
                  <span key={i} className="km-badge bg-light-green text-primary">{c}</span>
                ))}
              </div>
              <div className="rounded-xl bg-cream p-3 text-xs sm:text-sm">
                <strong className="text-earth">{lang === 'gu' ? 'સુધારણા:' : 'Improvement:'}</strong>{' '}
                {(soil.improvementMethods?.[lang] || soil.improvementMethods?.en || []).join(' • ')}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
