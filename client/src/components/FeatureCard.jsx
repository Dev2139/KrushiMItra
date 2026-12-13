import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function FeatureCard({ to, icon: Icon, color, title, desc }) {
  const { t } = useLanguage();
  return (
    <Link to={to} className="km-card km-card-hover p-5 flex flex-col">
      <div className={`h-11 w-11 rounded-xl flex items-center justify-center mb-3.5 ${color}`}>
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-base font-bold text-ink">{title}</h3>
      <p className="mt-1.5 text-xs sm:text-sm text-gray-600 leading-relaxed flex-1">{desc}</p>
      <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary">
        {t('common.viewDetails')} <ArrowRight className="h-3.5 w-3.5" />
      </span>
    </Link>
  );
}
