import { useState } from 'react';
import { FlaskConical, ArrowRight, Layers, Sprout, Droplets, Calculator, School } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { projectConfig } from '../data/projectConfig';
import { PageHeader, InfoBanner } from '../components/StatusState';

export function Science() {
  const { t, pick, lang } = useLanguage();
  const [soilPts, setSoilPts] = useState(40);
  const [seasonPts, setSeasonPts] = useState(35);
  const [waterPts, setWaterPts] = useState(25);

  const workflow = [
    { en: 'Farmer Input', gu: 'ખેડૂતની વિગત' },
    { en: 'Local Agricultural Data', gu: 'સ્થાનિક કૃષિ ડેટા' },
    { en: 'JavaScript Decision Logic', gu: 'JavaScript નિર્ણય તર્ક' },
    { en: 'Farming Recommendation', gu: 'ખેતી ભલામણ' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 fade-in-up space-y-8">
      <PageHeader
        icon={FlaskConical}
        title={t('sciencePage.title')}
        subtitle={t('sciencePage.subtitle')}
        badge={pick(projectConfig.school)}
      />

      {/* Identity Banner */}
      <section className="km-card p-6 sm:p-8 bg-gradient-to-r from-primary-dark to-primary text-white">
        <div className="flex items-center gap-2 text-amber-300 text-sm font-bold mb-1">
          <School className="h-4 w-4" />
          {pick(projectConfig.school)}
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold">{pick(projectConfig.title)}</h2>
        <p className="text-lg font-bold text-green-200 mt-1">{pick(projectConfig.subtitle)}</p>
        <p className="text-sm text-green-100 mt-3 max-w-3xl leading-relaxed">
          {lang === 'gu'
            ? 'આ એક AI-પ્રેરિત શૈક્ષણિક પ્રોટોટાઈપ છે જે પૂર્વ-નિર્ધારિત સ્થાનિક ડેટા અને પારદર્શક નિયમ-આધારિત અલ્ગોરિધમ પર કામ કરે છે — કોઈ ટ્રેઈન્ડ મશીન લર્નિંગ મોડેલ કે ઇન્ટરનેટ API વગર.'
            : 'This is an AI-inspired educational prototype powered by predefined local agricultural data and deterministic JavaScript rule-based algorithms — NOT a trained machine learning model or external AI API.'}
        </p>
      </section>

      {/* Workflow */}
      <section className="km-card p-6 sm:p-8">
        <h2 className="text-xl font-extrabold text-primary-dark mb-5">
          {lang === 'gu' ? 'સિસ્ટમ કાર્યપ્રણાલી (વર્કફ્લો)' : 'How Decision Logic Works'}
        </h2>
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          {workflow.map((step, idx) => (
            <div key={idx} className="flex items-center gap-3 w-full md:w-auto">
              <div className="flex-1 rounded-2xl bg-light-green border border-green-300 px-5 py-4 text-center font-extrabold text-primary-dark text-sm">
                {pick(step)}
              </div>
              {idx < workflow.length - 1 && (
                <ArrowRight className="h-5 w-5 text-primary shrink-0 rotate-90 md:rotate-0" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Interactive scoring demo */}
      <section className="km-card p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-4">
          <h2 className="text-xl font-extrabold text-primary-dark">
            {lang === 'gu' ? 'ઇન્ટરેક્ટિવ સ્કોરિંગ ડેમો (40 + 35 + 25 = 100)' : 'Interactive Scoring Demo (40 + 35 + 25 = 100)'}
          </h2>
          <div>
            <div className="flex justify-between text-sm font-bold"><span>{lang === 'gu' ? 'જમીન (0–40)' : 'Soil (0–40)'}</span><span>{soilPts}</span></div>
            <input type="range" min="0" max="40" value={soilPts} onChange={(e) => setSoilPts(Number(e.target.value))} className="w-full accent-amber-700" />
          </div>
          <div>
            <div className="flex justify-between text-sm font-bold"><span>{lang === 'gu' ? 'ઋતુ (0 અથવા 35)' : 'Season (0 or 35)'}</span><span>{seasonPts}</span></div>
            <input type="range" min="0" max="35" step="35" value={seasonPts} onChange={(e) => setSeasonPts(Number(e.target.value))} className="w-full accent-amber-500" />
          </div>
          <div>
            <div className="flex justify-between text-sm font-bold"><span>{lang === 'gu' ? 'પાણી (0–25)' : 'Water (0–25)'}</span><span>{waterPts}</span></div>
            <input type="range" min="0" max="25" value={waterPts} onChange={(e) => setWaterPts(Number(e.target.value))} className="w-full accent-sky-600" />
          </div>
        </div>
        <div className="lg:col-span-4 rounded-2xl bg-primary text-white p-6 text-center">
          <div className="text-xs font-bold uppercase">{t('recPage.scoreLabel')}</div>
          <div className="text-5xl font-extrabold my-2">{soilPts + seasonPts + waterPts}</div>
          <div className="text-xs text-green-200">/ 100</div>
        </div>
      </section>

      {/* Science pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
        {[
          { icon: Layers, title: { en: 'Soil Health & pH', gu: 'જમીનની તંદુરસ્તી અને pH' }, desc: { en: 'Soil texture controls water retention and aeration; pH controls nutrient availability.', gu: 'જમીનનું બંધારણ પાણી સંગ્રહ અને pH પોષક તત્વોની ઉપલબ્ધતા નક્કી કરે છે.' } },
          { icon: Sprout, title: { en: 'Crop & Season Alignment', gu: 'પાક અને ઋતુ સુસંગતતા' }, desc: { en: 'Matching Kharif, Rabi, and Zaid windows prevents heat/rain stress.', gu: 'ખરીફ, રવી અને જાયદ ઋતુ મુજબ વાવેતર પાકને હવામાનના નુકસાનથી બચાવે છે.' } },
          { icon: Droplets, title: { en: 'Water Conservation', gu: 'પાણી સંરક્ષણ' }, desc: { en: 'Drip irrigation & mulching minimize evaporation and save groundwater.', gu: 'ટપક સિંચાઈ અને મલ્ચિંગથી બાષ્પીભવન ઘટે છે અને પાણી બચે છે.' } },
          { icon: Calculator, title: { en: 'Agricultural Mathematics', gu: 'ખેતીમાં ગણિત' }, desc: { en: 'Volume = Area × Depth; Break-even = Expenses ÷ Production; Plant Population = Area ÷ (Row × Plant).', gu: 'પાણી = વિસ્તાર × ઊંડાઈ; નફો = આવક − ખર્ચ; બિયારણ = વિસ્તાર × દર.' } },
        ].map((card, i) => {
          const Icon = card.icon;
          return (
            <div key={i} className="km-card p-6">
              <div className="flex items-center gap-2.5 mb-2">
                <Icon className="h-5 w-5 text-primary" />
                <h3 className="font-extrabold text-ink text-base">{pick(card.title)}</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">{pick(card.desc)}</p>
            </div>
          );
        })}
      </div>

      <InfoBanner variant="green">
        {pick(projectConfig.tagline)} — {pick(projectConfig.school)}
      </InfoBanner>
    </div>
  );
}
