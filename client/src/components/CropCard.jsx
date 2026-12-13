import { Link } from 'react-router-dom';
import { Droplets, Sun, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SmartImage } from './SmartImage';

export function CropCard({ crop }) {
  const { t, pick } = useLanguage();

  return (
    <article className="km-card km-card-hover overflow-hidden flex flex-col">
      <div className="h-44 bg-cream overflow-hidden">
        <SmartImage
          src={crop.image}
          alt={`${crop.name.en} / ${crop.name.gu}`}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <div className="text-xs font-bold text-earth mb-1">{pick(crop.category)}</div>
        <h3 className="text-lg font-extrabold text-primary">{pick(crop.name)}</h3>
        <div className="text-xs text-gray-500 mb-2">
          {crop.name.gu} • {crop.name.en}
        </div>

        <div className="flex flex-wrap gap-1.5 my-2">
          {crop.seasons.map((s) => (
            <span key={s} className="km-badge bg-amber-50 text-amber-800">
              <Sun className="h-3 w-3" />
              {t(`common.seasons.${s}`)}
            </span>
          ))}
          <span className="km-badge bg-sky-50 text-sky-800">
            <Droplets className="h-3 w-3" />
            {t(`common.water.${crop.waterRequirement}`)}
          </span>
        </div>

        <p className="text-xs sm:text-sm text-gray-600 line-clamp-2 flex-1 mt-1">
          {pick(crop.description)}
        </p>

        <Link
          to={`/crops/${crop.slug}`}
          className="mt-4 km-btn-secondary w-full text-sm py-2.5"
        >
          {t('common.viewDetails')}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
