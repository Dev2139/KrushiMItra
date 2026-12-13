import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Search, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { articlesData } from '../data/articles';
import { PageHeader, EmptyState } from '../components/StatusState';

export function Knowledge() {
  const { t, pick, lang } = useLanguage();
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('all');

  const categories = useMemo(() => {
    const map = new Map();
    articlesData.forEach((a) => map.set(a.categoryKey, a.categoryLabel));
    return [...map.entries()];
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return articlesData.filter((a) => {
      const catOk = cat === 'all' || a.categoryKey === cat;
      const qOk =
        !q ||
        a.title.en.toLowerCase().includes(q) ||
        a.title.gu.toLowerCase().includes(q) ||
        a.summary.en.toLowerCase().includes(q) ||
        a.summary.gu.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [search, cat]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 fade-in-up space-y-6">
      <PageHeader icon={BookOpen} title={t('knowledgePage.title')} subtitle={t('knowledgePage.subtitle')} />

      <div className="km-card p-5 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            className="km-input pl-10"
            placeholder={t('common.search') + '...'}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className="km-input sm:w-72" value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="all">{t('common.all')}</option>
          {categories.map(([key, label]) => (
            <option key={key} value={key}>{pick(label)}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((a) => (
            <article key={a.slug} className="km-card km-card-hover p-6 flex flex-col justify-between gap-4">
              <div>
                <span className="km-badge bg-light-green text-primary mb-2">{pick(a.categoryLabel)}</span>
                <h2 className="text-lg font-extrabold text-primary-dark">{pick(a.title)}</h2>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{pick(a.summary)}</p>
              </div>
              <Link to={`/knowledge/${a.slug}`} className="km-btn-secondary py-2 text-xs self-start">
                {t('common.viewDetails')} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
