import { useState } from 'react';
import { Calculator, IndianRupee, Maximize2, Sprout, Beaker, Scale, Grid } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  calculateProfit,
  calculateSeedQuantity,
  convertLandArea,
  calculateFertilizerQuantity,
  calculateBreakEvenPrice,
  calculatePlantPopulation,
  formatINR,
} from '../utils/calculators';
import { PageHeader, InfoBanner } from '../components/StatusState';

export function Calculators() {
  const { t, lang } = useLanguage();
  const [tab, setTab] = useState('profit');

  // 1. Profit
  const [pf, setPf] = useState({ landArea: '2', yieldPerUnitArea: '12', sellingPrice: '5500', seedCost: '4000', fertilizerCost: '8000', labourCost: '14000', irrigationCost: '5000', otherCost: '3000' });
  const [pfResult, setPfResult] = useState(() => calculateProfit({ landArea: 2, yieldPerUnitArea: 12, sellingPrice: 5500, seedCost: 4000, fertilizerCost: 8000, labourCost: 14000, irrigationCost: 5000, otherCost: 3000 }));

  // 2. Seed
  const [sd, setSd] = useState({ landArea: '2', seedRate: '40' });
  const [sdResult, setSdResult] = useState(() => calculateSeedQuantity({ landArea: 2, seedRate: 40 }));

  // 3. Area
  const [ar, setAr] = useState({ value: '1', unit: 'acre', vighaSqMeters: '1618.74' });
  const [arResult, setArResult] = useState(() => convertLandArea({ value: 1, unit: 'acre', vighaSqMeters: 1618.74 }));

  // 4. Fertilizer
  const [ft, setFt] = useState({ nutrientRequired: '50', nutrientPercentage: '46' });
  const [ftResult, setFtResult] = useState(() => calculateFertilizerQuantity({ nutrientRequired: 50, nutrientPercentage: 46 }));

  // 5. Break-even
  const [be, setBe] = useState({ totalExpenses: '34000', expectedProduction: '24' });
  const [beResult, setBeResult] = useState(() => calculateBreakEvenPrice({ totalExpenses: 34000, expectedProduction: 24 }));

  // 6. Plant Population
  const [pp, setPp] = useState({ areaSquareMeters: '4047', rowSpacingMeters: '0.9', plantSpacingMeters: '0.3' });
  const [ppResult, setPpResult] = useState(() => calculatePlantPopulation({ areaSquareMeters: 4047, rowSpacingMeters: 0.9, plantSpacingMeters: 0.3 }));

  const tabs = [
    { key: 'profit', icon: IndianRupee, label: lang === 'gu' ? 'નફો કેલ્ક્યુલેટર' : 'Profit' },
    { key: 'seed', icon: Sprout, label: lang === 'gu' ? 'બિયારણ' : 'Seed Quantity' },
    { key: 'area', icon: Maximize2, label: lang === 'gu' ? 'જમીન માપ' : 'Land Area' },
    { key: 'fertilizer', icon: Beaker, label: lang === 'gu' ? 'ખાતર જથ્થો' : 'Fertilizer' },
    { key: 'breakeven', icon: Scale, label: lang === 'gu' ? 'બ્રેક-ઈવન ભાવ' : 'Break-Even Price' },
    { key: 'population', icon: Grid, label: lang === 'gu' ? 'છોડ સંખ્યા' : 'Plant Population' },
  ];

  const errTxt = lang === 'gu' ? 'કૃપા કરીને માન્ય ધન સંખ્યા દાખલ કરો (શૂન્ય કે ઋણ નહીં).' : 'Please enter valid positive numbers (no negatives or zero divisors).';

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 fade-in-up space-y-6">
      <PageHeader icon={Calculator} title={t('calcPage.title')} subtitle={t('calcPage.subtitle')} />

      <div className="flex flex-wrap gap-2">
        {tabs.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition ${
                tab === item.key
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-light-green'
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* 1. Profit Calculator */}
      {tab === 'profit' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setPfResult(calculateProfit(pf));
            }}
            className="lg:col-span-7 km-card p-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {[
              ['landArea', lang === 'gu' ? 'જમીન (એકર/હેક્ટર)' : 'Land Area'],
              ['yieldPerUnitArea', lang === 'gu' ? 'ઉપજ (પ્રતિ એકમ)' : 'Yield / Unit Area'],
              ['sellingPrice', lang === 'gu' ? 'વેચાણ ભાવ (₹)' : 'Selling Price (₹)'],
              ['seedCost', lang === 'gu' ? 'બિયારણ ખર્ચ (₹)' : 'Seed Cost (₹)'],
              ['fertilizerCost', lang === 'gu' ? 'ખાતર ખર્ચ (₹)' : 'Fertilizer Cost (₹)'],
              ['labourCost', lang === 'gu' ? 'મજૂરી ખર્ચ (₹)' : 'Labour Cost (₹)'],
              ['irrigationCost', lang === 'gu' ? 'સિંચાઈ ખર્ચ (₹)' : 'Irrigation Cost (₹)'],
              ['otherCost', lang === 'gu' ? 'અન્ય ખર્ચ (₹)' : 'Other Cost (₹)'],
            ].map(([k, lbl]) => (
              <div key={k}>
                <label className="km-label">{lbl}</label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  className="km-input"
                  value={pf[k]}
                  onChange={(e) => setPf({ ...pf, [k]: e.target.value })}
                />
              </div>
            ))}
            <div className="sm:col-span-2 flex gap-3 pt-2">
              <button type="submit" className="km-btn-primary">{t('common.calculate')}</button>
              <button type="button" onClick={() => { setPf({ landArea: '', yieldPerUnitArea: '', sellingPrice: '', seedCost: '0', fertilizerCost: '0', labourCost: '0', irrigationCost: '0', otherCost: '0' }); setPfResult(null); }} className="km-btn-outline">{t('common.reset')}</button>
            </div>
          </form>

          <div className="lg:col-span-5 km-card p-6 space-y-3 text-sm">
            <h2 className="text-lg font-extrabold text-primary">{lang === 'gu' ? 'પરિણામ' : 'Result'}</h2>
            {pfResult ? (
              <>
                <div className="flex justify-between rounded-xl bg-cream p-3"><span>{lang === 'gu' ? 'કુલ ઉત્પાદન' : 'Total Production'}</span><strong>{pfResult.totalProduction ?? pfResult.production}</strong></div>
                <div className="flex justify-between rounded-xl bg-cream p-3"><span>{lang === 'gu' ? 'અંદાજિત આવક' : 'Estimated Revenue'}</span><strong className="text-primary">{formatINR(pfResult.revenue)}</strong></div>
                <div className="flex justify-between rounded-xl bg-cream p-3"><span>{lang === 'gu' ? 'કુલ ખર્ચ' : 'Total Expenses'}</span><strong className="text-earth">{formatINR(pfResult.totalExpenses)}</strong></div>
                <div className={`flex justify-between rounded-2xl p-4 font-extrabold text-lg ${pfResult.isProfit ? 'bg-light-green text-primary' : 'bg-red-50 text-red-700'}`}>
                  <span>{lang === 'gu' ? 'અંદાજિત નફો / નુકસાન' : 'Est. Profit / Loss'}</span>
                  <span>{formatINR(pfResult.profit)}</span>
                </div>
                <p className="text-xs text-gray-500">Formula: Profit = (Area × Yield × Price) − Expenses</p>
              </>
            ) : (
              <InfoBanner variant="amber">{errTxt}</InfoBanner>
            )}
          </div>
        </div>
      )}

      {/* 2. Seed Quantity */}
      {tab === 'seed' && (
        <form
          onSubmit={(e) => { e.preventDefault(); setSdResult(calculateSeedQuantity(sd)); }}
          className="km-card p-6 max-w-2xl space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="km-label">{lang === 'gu' ? 'જમીનનો વિસ્તાર' : 'Land Area'}</label>
              <input type="number" min="0" step="any" className="km-input" value={sd.landArea} onChange={(e) => setSd({ ...sd, landArea: e.target.value })} />
            </div>
            <div>
              <label className="km-label">{lang === 'gu' ? 'બિયારણ દર (kg / એકમ)' : 'Seed Rate (kg / unit)'}</label>
              <input type="number" min="0" step="any" className="km-input" value={sd.seedRate} onChange={(e) => setSd({ ...sd, seedRate: e.target.value })} />
            </div>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="km-btn-primary">{t('common.calculate')}</button>
            <button type="button" onClick={() => { setSd({ landArea: '', seedRate: '' }); setSdResult(null); }} className="km-btn-outline">{t('common.reset')}</button>
          </div>
          {sdResult ? (
            <div className="rounded-2xl bg-light-green p-5 text-center">
              <div className="text-3xl font-extrabold text-primary-dark">{sdResult.seedRequired} kg</div>
              <div className="text-xs text-primary mt-1">Formula: Land Area × Seed Rate</div>
            </div>
          ) : <InfoBanner variant="amber">{errTxt}</InfoBanner>}
        </form>
      )}

      {/* 3. Land Area Converter */}
      {tab === 'area' && (
        <form
          onSubmit={(e) => { e.preventDefault(); setArResult(convertLandArea(ar)); }}
          className="km-card p-6 max-w-4xl space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="km-label">{lang === 'gu' ? 'માપ' : 'Value'}</label>
              <input type="number" min="0" step="any" className="km-input" value={ar.value} onChange={(e) => setAr({ ...ar, value: e.target.value })} />
            </div>
            <div>
              <label className="km-label">{lang === 'gu' ? 'એકમ' : 'Unit'}</label>
              <select className="km-input" value={ar.unit} onChange={(e) => setAr({ ...ar, unit: e.target.value })}>
                <option value="acre">{lang === 'gu' ? 'એકર' : 'Acre'}</option>
                <option value="hectare">{lang === 'gu' ? 'હેક્ટર' : 'Hectare'}</option>
                <option value="sq_meter">{lang === 'gu' ? 'ચો. મીટર (m²)' : 'Sq. Meter (m²)'}</option>
                <option value="sq_foot">{lang === 'gu' ? 'ચો. ફૂટ (ft²)' : 'Sq. Foot (ft²)'}</option>
                <option value="vigha">{lang === 'gu' ? 'વીઘા (સ્થાનિક માપ)' : 'Vigha (custom)'}</option>
              </select>
            </div>
            <div>
              <label className="km-label">{lang === 'gu' ? 'સ્થાનિક વીઘા (m² - મરજિયાત)' : 'Local Vigha Size (m²)'}</label>
              <input type="number" min="1" step="any" className="km-input" value={ar.vighaSqMeters} onChange={(e) => setAr({ ...ar, vighaSqMeters: e.target.value })} />
            </div>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="km-btn-primary">{t('common.calculate')}</button>
            <button type="button" onClick={() => { setAr({ value: '', unit: 'acre', vighaSqMeters: '1618.74' }); setArResult(null); }} className="km-btn-outline">{t('common.reset')}</button>
          </div>
          {arResult ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="rounded-xl bg-cream p-4"><div className="text-xs font-bold">Acre</div><div className="text-xl font-extrabold text-primary">{arResult.acre}</div></div>
              <div className="rounded-xl bg-cream p-4"><div className="text-xs font-bold">Hectare</div><div className="text-xl font-extrabold text-primary">{arResult.hectare}</div></div>
              <div className="rounded-xl bg-cream p-4"><div className="text-xs font-bold">m²</div><div className="text-xl font-extrabold text-primary">{arResult.sq_meter.toLocaleString('en-IN')}</div></div>
              <div className="rounded-xl bg-cream p-4"><div className="text-xs font-bold">ft²</div><div className="text-xl font-extrabold text-primary">{arResult.sq_foot.toLocaleString('en-IN')}</div></div>
            </div>
          ) : <InfoBanner variant="amber">{errTxt}</InfoBanner>}
        </form>
      )}

      {/* 4. Fertilizer Quantity */}
      {tab === 'fertilizer' && (
        <form
          onSubmit={(e) => { e.preventDefault(); setFtResult(calculateFertilizerQuantity(ft)); }}
          className="km-card p-6 max-w-2xl space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="km-label">{lang === 'gu' ? 'જરૂરી પોષક તત્વ (kg)' : 'Nutrient Required (kg)'}</label>
              <input type="number" min="0" step="any" className="km-input" value={ft.nutrientRequired} onChange={(e) => setFt({ ...ft, nutrientRequired: e.target.value })} />
            </div>
            <div>
              <label className="km-label">{lang === 'gu' ? 'ખાતરમાં પોષક તત્વ (%)' : 'Nutrient % in Fertilizer'}</label>
              <input type="number" min="0.1" max="100" step="any" className="km-input" value={ft.nutrientPercentage} onChange={(e) => setFt({ ...ft, nutrientPercentage: e.target.value })} />
            </div>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="km-btn-primary">{t('common.calculate')}</button>
            <button type="button" onClick={() => { setFt({ nutrientRequired: '', nutrientPercentage: '' }); setFtResult(null); }} className="km-btn-outline">{t('common.reset')}</button>
          </div>
          {ftResult ? (
            <div className="rounded-2xl bg-light-green p-5 text-center">
              <div className="text-3xl font-extrabold text-primary-dark">{ftResult.fertilizerRequired} kg</div>
              <div className="text-xs text-primary mt-1">Formula: Nutrient Required ÷ (Nutrient % ÷ 100)</div>
            </div>
          ) : <InfoBanner variant="amber">{errTxt}</InfoBanner>}
        </form>
      )}

      {/* 5. Break-Even Price */}
      {tab === 'breakeven' && (
        <form
          onSubmit={(e) => { e.preventDefault(); setBeResult(calculateBreakEvenPrice(be)); }}
          className="km-card p-6 max-w-2xl space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="km-label">{lang === 'gu' ? 'કુલ ખર્ચ (₹)' : 'Total Expenses (₹)'}</label>
              <input type="number" min="0" step="any" className="km-input" value={be.totalExpenses} onChange={(e) => setBe({ ...be, totalExpenses: e.target.value })} />
            </div>
            <div>
              <label className="km-label">{lang === 'gu' ? 'અંદાજિત ઉત્પાદન' : 'Expected Production'}</label>
              <input type="number" min="0" step="any" className="km-input" value={be.expectedProduction} onChange={(e) => setBe({ ...be, expectedProduction: e.target.value })} />
            </div>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="km-btn-primary">{t('common.calculate')}</button>
            <button type="button" onClick={() => { setBe({ totalExpenses: '', expectedProduction: '' }); setBeResult(null); }} className="km-btn-outline">{t('common.reset')}</button>
          </div>
          {beResult ? (
            <div className="rounded-2xl bg-amber-50 p-5 text-center border border-amber-200">
              <div className="text-3xl font-extrabold text-earth">{formatINR(beResult.breakEvenPrice)} / unit</div>
              <div className="text-xs text-amber-800 mt-1">Formula: Total Expenses ÷ Expected Production</div>
            </div>
          ) : <InfoBanner variant="amber">{errTxt}</InfoBanner>}
        </form>
      )}

      {/* 6. Plant Population */}
      {tab === 'population' && (
        <form
          onSubmit={(e) => { e.preventDefault(); setPpResult(calculatePlantPopulation(pp)); }}
          className="km-card p-6 max-w-3xl space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="km-label">{lang === 'gu' ? 'વિસ્તાર (m²)' : 'Area (m²)'}</label>
              <input type="number" min="1" step="any" className="km-input" value={pp.areaSquareMeters} onChange={(e) => setPp({ ...pp, areaSquareMeters: e.target.value })} />
            </div>
            <div>
              <label className="km-label">{lang === 'gu' ? 'ચાસ અંતર (m)' : 'Row Spacing (m)'}</label>
              <input type="number" min="0.05" step="any" className="km-input" value={pp.rowSpacingMeters} onChange={(e) => setPp({ ...pp, rowSpacingMeters: e.target.value })} />
            </div>
            <div>
              <label className="km-label">{lang === 'gu' ? 'છોડ અંતર (m)' : 'Plant Spacing (m)'}</label>
              <input type="number" min="0.05" step="any" className="km-input" value={pp.plantSpacingMeters} onChange={(e) => setPp({ ...pp, plantSpacingMeters: e.target.value })} />
            </div>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="km-btn-primary">{t('common.calculate')}</button>
            <button type="button" onClick={() => { setPp({ areaSquareMeters: '', rowSpacingMeters: '', plantSpacingMeters: '' }); setPpResult(null); }} className="km-btn-outline">{t('common.reset')}</button>
          </div>
          {ppResult ? (
            <div className="rounded-2xl bg-light-green p-5 text-center">
              <div className="text-3xl font-extrabold text-primary-dark">
                {ppResult.plantPopulation.toLocaleString('en-IN')} {lang === 'gu' ? 'છોડ' : 'plants'}
              </div>
              <div className="text-xs text-primary mt-1">Formula: Area (m²) ÷ (Row Spacing × Plant Spacing)</div>
            </div>
          ) : <InfoBanner variant="amber">{errTxt}</InfoBanner>}
        </form>
      )}
    </div>
  );
}
