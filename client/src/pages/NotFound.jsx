import { Link } from 'react-router-dom';
import { Home as HomeIcon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center space-y-4">
      <h1 className="text-4xl font-extrabold text-primary-dark">{t('notFound.title')}</h1>
      <p className="text-gray-600">{t('notFound.desc')}</p>
      <Link to="/" className="km-btn-primary inline-flex">
        <HomeIcon className="h-4 w-4" />
        {t('notFound.goHome')}
      </Link>
    </div>
  );
}
