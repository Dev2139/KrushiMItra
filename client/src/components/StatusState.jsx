import { Link } from 'react-router-dom';
import { Inbox, Info, ChevronRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function EmptyState({ message }) {
  const { t } = useLanguage();
  return (
    <div className="km-card p-10 text-center text-gray-500 my-6">
      <Inbox className="h-10 w-10 mx-auto mb-3 text-gray-400" />
      <p className="text-sm sm:text-base font-medium">{message || t('common.noResults')}</p>
    </div>
  );
}

export function InfoBanner({ children, variant = 'green' }) {
  const styles = {
    green: 'bg-light-green/70 border-green-200 text-primary',
    amber: 'bg-amber-50 border-amber-200 text-amber-900',
    blue: 'bg-sky-50 border-sky-200 text-sky-900',
  };
  return (
    <div className={`flex items-start gap-3 rounded-2xl border p-4 text-sm leading-relaxed ${styles[variant] || styles.green}`}>
      <Info className="h-5 w-5 shrink-0 mt-0.5" />
      <div>{children}</div>
    </div>
  );
}

export function PageHeader({ icon: Icon, title, subtitle, badge }) {
  return (
    <div className="mb-7 fade-in-up">
      {badge && (
        <span className="km-badge bg-light-green text-primary mb-2.5 inline-flex">
          {badge}
        </span>
      )}
      <div className="flex items-start gap-3.5">
        {Icon && (
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-white shadow-sm">
            <Icon className="h-6 w-6" />
          </div>
        )}
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-primary-dark tracking-tight">{title}</h1>
          {subtitle && <p className="mt-1.5 text-sm sm:text-base text-gray-600 max-w-3xl leading-relaxed">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}

export function Breadcrumb({ items = [], backTo }) {
  const { t } = useLanguage();
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-gray-600">
        {items.map((item, idx) => (
          <span key={idx} className="inline-flex items-center gap-1.5">
            {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-gray-400" />}
            {item.to ? (
              <Link to={item.to} className="font-semibold text-primary hover:underline">
                {item.label}
              </Link>
            ) : (
              <span className="font-bold text-ink">{item.label}</span>
            )}
          </span>
        ))}
      </nav>
      {backTo && (
        <Link to={backTo} className="km-btn-outline py-1.5 px-3 text-xs">
          <ArrowLeft className="h-3.5 w-3.5" />
          {t('common.back')}
        </Link>
      )}
    </div>
  );
}
