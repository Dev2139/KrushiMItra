import { useParams, Link } from 'react-router-dom';
import { Droplets, Sun, Clock, Sprout, Bug, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { crops } from '../data/crops';
import { diseasesData } from '../data/diseases';
import { irrigationData } from '../data/irrigation';
import { Breadcrumb, EmptyState } from '../components/StatusState';
import { SmartImage } from '../components/SmartImage';

export function CropDetails() {
  const { id } = useParams();
  const { t, pick, lang } = useLanguage();

  const crop = crops.find((c) => c.slug === id);

  if (!crop) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12">
        <Breadcrumb items={[{ label: t('nav.home'), to: '/' }, { label: t('nav.crops'), to: '/crops' }]} backTo="/crops" />
        <EmptyState message={t('cropsPage.notFound')} />
      </div>
    );
  }

  const relatedDiseases = diseasesData.filter((d) => (d.affectedCrops || []).includes(crop.slug));
  const irrGuide = irrigationData.find((g) => g.cropSlug === crop.slug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 fade-in-up space-y-6">
      <Breadcrumb
        items={[
          { label: t('nav.home'), to: '/' },
          { label: t('nav.crops'), to: '/crops' },
          { label: pick(crop.name) },
        ]}
        backTo="/crops"
      />

      {/* Header Card */}
      <div className="km-card overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-5 bg-cream">
          <SmartImage
            src={crop.image}
            alt={`${crop.name.en} / ${crop.name.gu}`}
            className="h-64 md:h-full w-full object-cover"
          />
        </div>
        <div className="md:col-span-7 p-6 sm:p-8 space-y-4">
          <div className="text-xs font-extrabold uppercase tracking-wider text-earth">
            {pick(crop.category)}
          </div>
          <h1 className="text-3xl font-extrabold text-primary-dark">{pick(crop.name)}</h1>
          <div className="text-sm text-gray-500">
            {crop.name.gu} • {crop.name.en}{' '}
            {crop.scientificName && <span className="italic">({crop.scientificName})</span>}
          </div>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{pick(crop.description)}</p>

          <div className="flex flex-wrap gap-2">
            {crop.seasons.map((s) => (
              <span key={s} className="km-badge bg-amber-50 text-amber-800">
                <Sun className="h-3.5 w-3.5" />
                {t(`common.seasons.${s}`)}
              </span>
            ))}
            <span className="km-badge bg-sky-50 text-sky-800">
              <Droplets className="h-3.5 w-3.5" />
              {t(`common.water.${crop.waterRequirement}`)}
            </span>
            {crop.durationDays?.min && (
              <span className="km-badge bg-light-green text-primary">
                <Clock className="h-3.5 w-3.5" />
                {crop.durationDays.min}–{crop.durationDays.max} {lang === 'gu' ? 'દિવસ' : 'days'}
              </span>
            )}
            {crop.phRange?.min && (
              <span className="km-badge bg-cream text-earth border border-amber-200">
                pH {crop.phRange.min}–{crop.phRange.max}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Soil, Sowing, Harvesting, Practices */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
        <div className="km-card p-6 space-y-3">
          <h2 className="text-lg font-extrabold text-primary flex items-center gap-2">
            <Sprout className="h-5 w-5" />
            {lang === 'gu' ? 'વાવેતર અને લણણી' : 'Sowing & Harvesting'}
          </h2>
          <div>
            <strong className="text-ink">{lang === 'gu' ? 'વાવેતર:' : 'Sowing:'}</strong>{' '}
            {pick(crop.sowingInfo)}
          </div>
          <div>
            <strong className="text-ink">{lang === 'gu' ? 'લણણી:' : 'Harvesting:'}</strong>{' '}
            {pick(crop.harvestingInfo)}
          </div>
          <div>
            <strong className="text-ink">{lang === 'gu' ? 'હવામાન:' : 'Climate:'}</strong>{' '}
            {pick(crop.climateNote)}
          </div>
          <div>
            <strong className="text-ink">{lang === 'gu' ? 'યોગ્ય જમીન:' : 'Suitable Soils:'}</strong>{' '}
            {crop.soilTypes.map((s) => t(`common.soils.${s}`)).join(', ')}
          </div>
        </div>

        <div className="km-card p-6 space-y-3">
          <h2 className="text-lg font-extrabold text-primary">
            {lang === 'gu' ? 'ખેતી પદ્ધતિ અને વ્યવસ્થાપન' : 'Crop Management Practices'}
          </h2>
          <div>
            <strong className="text-ink">{lang === 'gu' ? 'જમીનની તૈયારી:' : 'Land Preparation:'}</strong>{' '}
            {pick(crop.landPreparation)}
          </div>
          <div>
            <strong className="text-ink">{lang === 'gu' ? 'બિયારણ:' : 'Seed Rate Note:'}</strong>{' '}
            {pick(crop.seedRateNote)}
          </div>
          <div>
            <strong className="text-ink">{lang === 'gu' ? 'નીંદણ નિયંત્રણ:' : 'Weed Management:'}</strong>{' '}
            {pick(crop.weedManagement)}
          </div>
          <div>
            <strong className="text-ink">{lang === 'gu' ? 'સંગ્રહ:' : 'Post-Harvest Storage:'}</strong>{' '}
            {pick(crop.postHarvestStorage)}
          </div>
        </div>
      </div>

      {/* Varieties & Irrigation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
        {crop.recommendedVarieties?.length > 0 && (
          <div className="km-card p-6">
            <h2 className="text-lg font-extrabold text-primary mb-3">
              {lang === 'gu' ? 'પ્રચલિત પ્રાદેશિક જાતો' : 'Recommended Regional Varieties'}
            </h2>
            <div className="flex flex-wrap gap-2">
              {crop.recommendedVarieties.map((v) => (
                <span key={v} className="km-badge bg-light-green text-primary">{v}</span>
              ))}
            </div>
          </div>
        )}

        {irrGuide && (
          <div className="km-card p-6">
            <h2 className="text-lg font-extrabold text-sky-900 mb-2 flex items-center gap-2">
              <Droplets className="h-5 w-5 text-sky-600" />
              {lang === 'gu' ? 'સિંચાઈ માર્ગદર્શન' : 'Irrigation Guidance'}
            </h2>
            <p className="text-gray-700 mb-2">{pick(irrGuide.generalWaterNeed)}</p>
            <div className="text-xs font-semibold text-sky-800">
              {lang === 'gu' ? 'મહત્વના તબક્કા:' : 'Critical Stages:'}{' '}
              {(irrGuide.criticalStages?.[lang] || irrGuide.criticalStages?.en || []).join(', ')}
            </div>
          </div>
        )}
      </div>

      {/* Related Diseases */}
      {relatedDiseases.length > 0 && (
        <div className="km-card p-6">
          <h2 className="text-lg font-extrabold text-amber-900 mb-3 flex items-center gap-2">
            <Bug className="h-5 w-5 text-amber-700" />
            {lang === 'gu' ? 'સંભવિત રોગ અને જીવાત' : 'Related Diseases & Pests'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {relatedDiseases.map((d) => (
              <Link
                key={d.slug}
                to={`/diseases/${d.slug}`}
                className="rounded-xl bg-cream p-3.5 border border-amber-200/70 hover:bg-amber-50 transition"
              >
                <div className="font-bold text-ink">{pick(d.name)}</div>
                <div className="text-xs text-gray-600 mt-1 line-clamp-2">{pick(d.causes)}</div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Source References */}
      {crop.sourceRefs?.length > 0 && (
        <div className="km-card p-5 text-xs sm:text-sm bg-cream">
          <div className="font-bold text-primary mb-2">{t('common.sources')}</div>
          <div className="flex flex-wrap gap-3">
            {crop.sourceRefs.map((ref, idx) => (
              <a
                key={idx}
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-primary font-semibold hover:underline"
              >
                {ref.organization}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
