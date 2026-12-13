import { useParams, Link } from 'react-router-dom';
import { ShieldCheck, Leaf, PhoneCall, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { diseasesData } from '../data/diseases';
import { crops } from '../data/crops';
import { Breadcrumb, EmptyState, InfoBanner } from '../components/StatusState';
import { SmartImage } from '../components/SmartImage';

export function DiseaseDetails() {
  const { id } = useParams();
  const { t, pick, lang } = useLanguage();
  const disease = diseasesData.find((d) => d.slug === id);

  if (!disease) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12">
        <Breadcrumb items={[{ label: t('nav.home'), to: '/' }, { label: t('nav.diseases'), to: '/diseases' }]} backTo="/diseases" />
        <EmptyState message={t('diseasePage.notFound')} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 fade-in-up space-y-6">
      <Breadcrumb
        items={[
          { label: t('nav.home'), to: '/' },
          { label: t('nav.diseases'), to: '/diseases' },
          { label: pick(disease.name) },
        ]}
        backTo="/diseases"
      />

      <InfoBanner variant="amber">{t('diseasePage.disclaimer')}</InfoBanner>

      <div className="km-card overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-4 bg-cream">
          <SmartImage src={disease.image} alt={pick(disease.name)} className="h-56 md:h-full w-full object-cover" />
        </div>
        <div className="md:col-span-8 p-6 space-y-3">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-primary-dark">{pick(disease.name)}</h1>
          {disease.scientificName && (
            <div className="text-sm italic text-gray-500">{disease.scientificName}</div>
          )}
          <p className="text-sm sm:text-base text-gray-700">
            <strong>{t('diseasePage.causes')}:</strong> {pick(disease.causes)}
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {(disease.affectedCrops || []).map((slug) => {
              const c = crops.find((x) => x.slug === slug);
              return (
                <Link
                  key={slug}
                  to={`/crops/${slug}`}
                  className="km-badge bg-light-green text-primary hover:underline"
                >
                  {c ? pick(c.name) : slug}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
        <div className="km-card p-6">
          <h2 className="text-lg font-extrabold text-primary mb-2 flex items-center gap-2">
            <ShieldCheck className="h-5 w-5" />
            {t('diseasePage.preventive')}
          </h2>
          <ul className="list-disc list-inside space-y-1.5 text-gray-700">
            {(disease.preventiveMeasures?.[lang] || disease.preventiveMeasures?.en || []).map((m, i) => (
              <li key={i}>{m}</li>
            ))}
          </ul>
        </div>

        <div className="km-card p-6">
          <h2 className="text-lg font-extrabold text-emerald-800 mb-2 flex items-center gap-2">
            <Leaf className="h-5 w-5" />
            {t('diseasePage.nonChemical')}
          </h2>
          <ul className="list-disc list-inside space-y-1.5 text-gray-700">
            {(disease.nonChemicalManagement?.[lang] || disease.nonChemicalManagement?.en || []).map((m, i) => (
              <li key={i}>{m}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="km-card p-5 bg-amber-50 border-amber-200 flex items-start gap-3 text-sm text-amber-900">
        <PhoneCall className="h-5 w-5 shrink-0 mt-0.5" />
        <div>
          <strong>{t('diseasePage.consult')}:</strong> {pick(disease.whenToConsultExpert)}
        </div>
      </div>

      {disease.sourceRefs?.length > 0 && (
        <div className="km-card p-5 text-xs sm:text-sm bg-cream">
          <div className="font-bold text-primary mb-2">{t('common.sources')}</div>
          <div className="flex flex-wrap gap-3">
            {disease.sourceRefs.map((ref, i) => (
              <a
                key={i}
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-primary font-semibold hover:underline"
              >
                {ref.organization} <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
