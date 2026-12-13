import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bug, Search, RotateCcw, ArrowRight, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { crops } from '../data/crops';
import { diseasesData } from '../data/diseases';
import { findDiseases, SYMPTOM_CATALOG, PLANT_PARTS } from '../utils/diseaseMatching';
import { PageHeader, InfoBanner, EmptyState } from '../components/StatusState';
import { SmartImage } from '../components/SmartImage';

export function DiseaseFinder() {
  const { t, pick, lang } = useLanguage();
  const [selectedCrop, setSelectedCrop] = useState('all');
  const [plantPart, setPlantPart] = useState('all');
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [results, setResults] = useState(null);
  const [warning, setWarning] = useState('');

  const toggleSymptom = (id) => {
    setWarning('');
    setSelectedSymptoms((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedSymptoms.length === 0) {
      setWarning(t('diseasePage.warning'));
      setResults(null);
      return;
    }
    setWarning('');
    setResults(findDiseases(diseasesData, selectedCrop, selectedSymptoms, plantPart));
  };

  const handleReset = () => {
    setSelectedCrop('all');
    setPlantPart('all');
    setSelectedSymptoms([]);
    setResults(null);
    setWarning('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 fade-in-up space-y-6">
      <PageHeader
        icon={Bug}
        title={t('diseasePage.title')}
        subtitle={t('diseasePage.subtitle')}
      />

      <InfoBanner variant="amber">{t('diseasePage.disclaimer')}</InfoBanner>

      <form onSubmit={handleSubmit} className="km-card p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="km-label" htmlFor="df-crop">{t('diseasePage.selectCrop')}</label>
            <select
              id="df-crop"
              className="km-input"
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
            >
              <option value="all">{t('common.all')}</option>
              {crops.map((c) => (
                <option key={c.slug} value={c.slug}>{pick(c.name)}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="km-label" htmlFor="df-part">{t('diseasePage.selectPart')}</label>
            <select
              id="df-part"
              className="km-input"
              value={plantPart}
              onChange={(e) => setPlantPart(e.target.value)}
            >
              {PLANT_PARTS.map((p) => (
                <option key={p.id} value={p.id}>{pick(p)}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <div className="km-label">{t('diseasePage.selectSymptoms')}</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {SYMPTOM_CATALOG.map((sym) => {
              const active = selectedSymptoms.includes(sym.id);
              return (
                <button
                  key={sym.id}
                  type="button"
                  onClick={() => toggleSymptom(sym.id)}
                  className={`flex items-center gap-2.5 rounded-xl border-2 px-4 py-3 text-left text-sm font-semibold transition ${
                    active
                      ? 'border-primary bg-light-green text-primary-dark shadow-sm'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-primary/40'
                  }`}
                >
                  <span
                    className={`h-4 w-4 rounded flex items-center justify-center border shrink-0 text-[11px] ${
                      active ? 'bg-primary border-primary text-white' : 'border-gray-400'
                    }`}
                  >
                    {active ? '✓' : ''}
                  </span>
                  <span>{pick(sym)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {warning && (
          <p className="text-sm font-semibold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5">
            {warning}
          </p>
        )}

        <div className="flex flex-wrap gap-3">
          <button type="submit" className="km-btn-primary">
            <Search className="h-5 w-5" />
            {t('diseasePage.submit')}
          </button>
          <button type="button" onClick={handleReset} className="km-btn-outline">
            <RotateCcw className="h-4 w-4" />
            {t('common.reset')}
          </button>
        </div>
      </form>

      {results !== null && (
        results.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {results.map((d) => (
              <article key={d.slug} className="km-card overflow-hidden flex flex-col">
                <div className="grid grid-cols-1 sm:grid-cols-12">
                  <div className="sm:col-span-4 bg-cream">
                    <SmartImage src={d.image} alt={pick(d.name)} className="h-44 sm:h-full w-full object-cover" />
                  </div>
                  <div className="sm:col-span-8 p-5 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-extrabold text-primary-dark">{pick(d.name)}</h3>
                      <span className="km-badge bg-light-green text-primary shrink-0">
                        {d.matchedSymptoms.length}/{selectedSymptoms.length}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-700">
                      <strong>{t('diseasePage.causes')}:</strong> {pick(d.causes)}
                    </p>
                    <div className="text-xs text-primary font-semibold flex items-center gap-1.5">
                      <ShieldCheck className="h-4 w-4 shrink-0" />
                      {(d.preventiveMeasures?.[lang] || d.preventiveMeasures?.en || [])[0]}
                    </div>
                    <Link to={`/diseases/${d.slug}`} className="km-btn-secondary py-2 px-3 text-xs mt-2 inline-flex">
                      {t('common.viewDetails')} <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )
      )}
    </div>
  );
}
