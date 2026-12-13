import { Landmark, ExternalLink, CheckCircle2, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { governmentSchemesData, farmerHelplinesData } from '../data/schemes';
import { PageHeader, InfoBanner } from '../components/StatusState';

export function Schemes() {
  const { t, pick, lang } = useLanguage();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 fade-in-up space-y-6">
      <PageHeader icon={Landmark} title={t('schemesPage.title')} subtitle={t('schemesPage.subtitle')} />

      <InfoBanner variant="amber">
        <strong>{t('schemesPage.disclaimer')}</strong>
      </InfoBanner>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {governmentSchemesData.map((s) => (
          <article key={s.slug} className="km-card p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <span className={`km-badge ${s.level === 'gujarat' ? 'bg-orange-100 text-earth' : 'bg-light-green text-primary'}`}>
                  {s.level === 'gujarat' ? (lang === 'gu' ? 'ગુજરાત સરકાર' : 'Gujarat Govt') : (lang === 'gu' ? 'કેન્દ્ર સરકાર' : 'Central Govt')}
                </span>
                <span className="km-badge bg-cream text-gray-700">{pick(s.category)}</span>
              </div>
              <h2 className="text-xl font-extrabold text-primary-dark">{pick(s.name)}</h2>
              <p className="text-sm text-gray-700 leading-relaxed">{pick(s.description)}</p>
              <ul className="space-y-1 text-xs sm:text-sm text-gray-700">
                {(s.keyFeatures?.[lang] || s.keyFeatures?.en || []).map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={s.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="km-btn-primary self-start text-sm"
            >
              {lang === 'gu' ? 'સત્તાવાર વેબસાઈટ જુઓ' : 'Visit Official Website'}
              <ExternalLink className="h-4 w-4" />
            </a>
          </article>
        ))}
      </div>

      {/* Helplines & Universities */}
      <section className="km-card p-6 space-y-4">
        <h2 className="text-xl font-extrabold text-primary-dark flex items-center gap-2">
          <Phone className="h-5 w-5" />
          {lang === 'gu' ? 'ખેડૂત હેલ્પલાઈન અને કૃષિ યુનિવર્સિટીઓ' : 'Farmer Helplines & Agricultural Universities'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
          {farmerHelplinesData.map((h, i) => (
            <div key={i} className="rounded-xl bg-cream p-4 border border-green-900/10">
              <div className="font-bold text-ink">{pick(h.name)}</div>
              <div className="text-xs text-gray-600 mt-0.5">{pick(h.note)}</div>
              {h.phone && <div className="text-base font-extrabold text-primary mt-2">{h.phone}</div>}
              {h.url && (
                <a href={h.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-primary mt-2 hover:underline">
                  {h.url} <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
