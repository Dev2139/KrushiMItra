import { useState } from 'react';
import { Droplets, Calculator, Waves } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { irrigationData } from '../data/irrigation';
import {
  calculateIrrigationWater,
  calculateDripDischarge,
  calculateIrrigationDuration,
} from '../utils/calculators';
import { PageHeader, InfoBanner } from '../components/StatusState';

export function Irrigation() {
  const { t, pick, lang } = useLanguage();
  const [selectedCrop, setSelectedCrop] = useState(irrigationData[0]?.cropSlug || 'cotton');

  // Water Volume inputs
  const [area, setArea] = useState('1000');
  const [depth, setDepth] = useState('40');

  // Drip Discharge inputs
  const [emitters, setEmitters] = useState('500');
  const [flowRate, setFlowRate] = useState('4');

  const guide = irrigationData.find((g) => g.cropSlug === selectedCrop) || irrigationData[0];
  const volRes = calculateIrrigationWater({ areaSqMeters: area, depthMm: depth });
  const dripRes = calculateDripDischarge({ numberOfEmitters: emitters, emitterFlowRate: flowRate });
  const durRes =
    volRes && dripRes
      ? calculateIrrigationDuration({ waterLiters: volRes.waterLiters, totalDischarge: dripRes.totalDischarge })
      : null;

  const methods = [
    { title: { en: 'Drip Irrigation', gu: 'ટપક સિંચાઈ' }, desc: { en: 'Delivers water slowly to roots, saving water and reducing weeds.', gu: 'મૂળ પાસે ધીમે પાણી આપે છે, પાણી અને નીંદણ ઘટાડે છે.' } },
    { title: { en: 'Sprinkler Irrigation', gu: 'ફુવારા સિંચાઈ' }, desc: { en: 'Sprays water like gentle rain — ideal for groundnut, wheat, and bajra.', gu: 'હળવા વરસાદની જેમ છંટકાવ — મગફળી, ઘઉં, બાજરી માટે શ્રેષ્ઠ.' } },
    { title: { en: 'Furrow Irrigation', gu: 'ચાસ પદ્ધતિ' }, desc: { en: 'Flows water in small channels between raised crop ridges.', gu: 'પાળા વચ્ચેની નાની ચાસમાં પાણી વહે છે.' } },
    { title: { en: 'Rainwater Harvesting', gu: 'વરસાદી પાણી સંગ્રહ' }, desc: { en: 'Farm ponds and well recharge capture monsoon runoff for dry spells.', gu: 'ખેત-તલાવડી અને કૂવા રિચાર્જ દ્વારા વરસાદી પાણીની બચત.' } },
    { title: { en: 'Mulching', gu: 'મલ્ચિંગ (આચ્છાદન)' }, desc: { en: 'Dry straw/leaves cover reduces evaporation and keeps roots cool.', gu: 'સૂકું ઘાસ પાથરવાથી બાષ્પીભવન ઘટે અને જમીન ઠંડી રહે.' } },
    { title: { en: 'Water Conservation', gu: 'પાણી બચત પદ્ધતિઓ' }, desc: { en: 'Irrigate early morning/evening and level fields evenly.', gu: 'સવારે કે સાંજે પાણી આપો અને ખેતર સમતળ રાખો.' } },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 fade-in-up space-y-8">
      <PageHeader icon={Droplets} title={t('irrPage.title')} subtitle={t('irrPage.subtitle')} />

      {/* Calculators */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 1. Water Volume */}
        <section className="km-card p-6 space-y-4">
          <h2 className="text-lg font-extrabold text-sky-900 flex items-center gap-2">
            <Calculator className="h-5 w-5" /> {t('irrPage.volTitle')}
          </h2>
          <div>
            <label className="km-label" htmlFor="irr-area">{lang === 'gu' ? 'વિસ્તાર (m²)' : 'Area (m²)'}</label>
            <input id="irr-area" type="number" min="1" className="km-input" value={area} onChange={(e) => setArea(e.target.value)} />
          </div>
          <div>
            <label className="km-label" htmlFor="irr-depth">{lang === 'gu' ? 'પાણીની ઊંડાઈ (mm)' : 'Depth (mm)'}</label>
            <input id="irr-depth" type="number" min="1" className="km-input" value={depth} onChange={(e) => setDepth(e.target.value)} />
          </div>
          <div className="rounded-xl bg-sky-50 p-4 text-center">
            <div className="text-2xl font-extrabold text-sky-900">
              {volRes ? `${volRes.waterLiters.toLocaleString('en-IN')} L` : '—'}
            </div>
            <div className="text-xs text-sky-700 mt-1">Formula: Area (m²) × Depth (mm)</div>
          </div>
        </section>

        {/* 2. Drip Discharge */}
        <section className="km-card p-6 space-y-4">
          <h2 className="text-lg font-extrabold text-primary-dark flex items-center gap-2">
            <Waves className="h-5 w-5" /> {t('irrPage.dripTitle')}
          </h2>
          <div>
            <label className="km-label" htmlFor="irr-emit">{lang === 'gu' ? 'ડ્રિપરની સંખ્યા' : 'Number of Emitters'}</label>
            <input id="irr-emit" type="number" min="1" className="km-input" value={emitters} onChange={(e) => setEmitters(e.target.value)} />
          </div>
          <div>
            <label className="km-label" htmlFor="irr-flow">{lang === 'gu' ? 'પ્રતિ ડ્રિપર પ્રવાહ (L/hr)' : 'Flow per Emitter (L/hr)'}</label>
            <input id="irr-flow" type="number" min="0.1" step="0.1" className="km-input" value={flowRate} onChange={(e) => setFlowRate(e.target.value)} />
          </div>
          <div className="rounded-xl bg-light-green p-4 text-center">
            <div className="text-2xl font-extrabold text-primary-dark">
              {dripRes ? `${dripRes.totalDischarge.toLocaleString('en-IN')} L/hr` : '—'}
            </div>
            <div className="text-xs text-primary mt-1">Formula: Emitters × Flow Rate</div>
          </div>
        </section>

        {/* 3. Irrigation Duration */}
        <section className="km-card p-6 space-y-4 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-earth mb-2">{t('irrPage.durTitle')}</h2>
            <p className="text-xs text-gray-600 mb-4">
              {lang === 'gu'
                ? 'જરૂરી પાણીનો જથ્થો ÷ કુલ ડ્રિપ પ્રવાહ = સિંચાઈનો અંદાજિત સમય.'
                : 'Required Water Volume (L) ÷ Total Discharge (L/hr) = Duration (hours).'}
            </p>
          </div>
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-6 text-center">
            <div className="text-3xl font-extrabold text-earth">
              {durRes ? `${durRes.durationHours} ${lang === 'gu' ? 'કલાક' : 'hrs'}` : '—'}
            </div>
            {durRes && (
              <div className="text-xs font-semibold text-amber-800 mt-1">
                ({durRes.durationMinutes} {lang === 'gu' ? 'મિનિટ' : 'minutes'})
              </div>
            )}
          </div>
          <InfoBanner variant="blue">
            {lang === 'gu' ? 'આ માત્ર ગાણિતિક ગણતરી છે.' : 'Mathematical volume & duration only.'}
          </InfoBanner>
        </section>
      </div>

      {/* Crop-specific guide */}
      {guide && (
        <section className="km-card p-6 sm:p-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-xl font-extrabold text-primary-dark">{pick(guide.cropName)}</h2>
            <select
              className="km-input sm:w-64"
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              aria-label={t('irrPage.selectCrop')}
            >
              {irrigationData.map((g) => (
                <option key={g.cropSlug} value={g.cropSlug}>{pick(g.cropName)}</option>
              ))}
            </select>
          </div>
          <p className="text-sm text-gray-700 bg-light-green/50 rounded-xl p-4">{pick(guide.generalWaterNeed)}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="rounded-xl bg-cream p-4">
              <div className="font-bold text-primary mb-1">{lang === 'gu' ? 'મહત્વના તબક્કા' : 'Critical Stages'}</div>
              <ul className="list-disc list-inside text-xs sm:text-sm space-y-1">
                {(guide.criticalStages?.[lang] || guide.criticalStages?.en || []).map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
            <div className="rounded-xl bg-cream p-4">
              <div className="font-bold text-sky-900 mb-1">{lang === 'gu' ? 'યોગ્ય પદ્ધતિ' : 'Suitable Methods'}</div>
              <ul className="list-disc list-inside text-xs sm:text-sm space-y-1">
                {(guide.suitableMethods?.[lang] || guide.suitableMethods?.en || []).map((m, i) => <li key={i}>{m}</li>)}
              </ul>
            </div>
            <div className="rounded-xl bg-cream p-4">
              <div className="font-bold text-emerald-800 mb-1">{lang === 'gu' ? 'પાણી બચત' : 'Conservation Tips'}</div>
              <ul className="list-disc list-inside text-xs sm:text-sm space-y-1">
                {(guide.conservationTips?.[lang] || guide.conservationTips?.en || []).map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Methods grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {methods.map((m, idx) => (
          <div key={idx} className="km-card p-5">
            <h3 className="font-bold text-primary-dark mb-1.5">{pick(m.title)}</h3>
            <p className="text-sm text-gray-600">{pick(m.desc)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
