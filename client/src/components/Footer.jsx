import { Link } from 'react-router-dom';
import { Sprout } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-16 border-t border-green-900/10 bg-primary-dark text-green-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-golden text-primary-dark">
                <Sprout className="h-5 w-5" />
              </div>
              <div>
                <div className="text-lg font-extrabold text-white">{t('brand.title')}</div>
                <div className="text-xs font-semibold text-green-200">{t('brand.subtitle')}</div>
              </div>
            </div>
            <p className="text-xs font-bold text-amber-300 mb-2">{t('brand.presentedBy')}</p>
            <p className="text-sm text-green-100/90 leading-relaxed">{t('footer.about')}</p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-green-200 mb-3">
              {t('nav.more')}
            </h3>
            <ul className="grid grid-cols-2 gap-2 text-sm text-green-100/90">
              <li><Link to="/crops" className="hover:text-white transition">{t('nav.crops')}</Link></li>
              <li><Link to="/recommendation" className="hover:text-white transition">{t('nav.recommendation')}</Link></li>
              <li><Link to="/diseases" className="hover:text-white transition">{t('nav.diseases')}</Link></li>
              <li><Link to="/soil" className="hover:text-white transition">{t('nav.soil')}</Link></li>
              <li><Link to="/fertilizers" className="hover:text-white transition">{t('nav.fertilizers')}</Link></li>
              <li><Link to="/irrigation" className="hover:text-white transition">{t('nav.irrigation')}</Link></li>
              <li><Link to="/market-prices" className="hover:text-white transition">{t('nav.market')}</Link></li>
              <li><Link to="/calendar" className="hover:text-white transition">{t('nav.calendar')}</Link></li>
              <li><Link to="/calculators" className="hover:text-white transition">{t('nav.calculators')}</Link></li>
              <li><Link to="/schemes" className="hover:text-white transition">{t('nav.schemes')}</Link></li>
              <li><Link to="/knowledge" className="hover:text-white transition">{t('nav.knowledge')}</Link></li>
              <li><Link to="/about" className="hover:text-white transition">{t('nav.about')}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-green-200 mb-3">
              {t('brand.school')}
            </h3>
            <p className="text-sm text-green-100/90 leading-relaxed bg-primary/60 rounded-xl p-3.5 border border-green-700">
              {t('footer.notice')}
            </p>
            <p className="mt-3 text-xs font-bold text-amber-200">{t('brand.tagline')}</p>
          </div>
        </div>

        <div className="mt-8 border-t border-green-800 pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-green-200">
          <span>© 2026 {t('brand.title')} • {t('brand.school')}</span>
          <span>{t('brand.subtitle')}</span>
        </div>
      </div>
    </footer>
  );
}
