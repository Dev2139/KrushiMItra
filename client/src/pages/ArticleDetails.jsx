import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { articlesData } from '../data/articles';
import { crops } from '../data/crops';
import { Breadcrumb, EmptyState } from '../components/StatusState';

export function ArticleDetails() {
  const { id } = useParams();
  const { t, pick, lang } = useLanguage();
  const article = articlesData.find((a) => a.slug === id);

  if (!article) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12">
        <Breadcrumb items={[{ label: t('nav.home'), to: '/' }, { label: t('nav.knowledge'), to: '/knowledge' }]} backTo="/knowledge" />
        <EmptyState />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 fade-in-up space-y-6">
      <Breadcrumb
        items={[
          { label: t('nav.home'), to: '/' },
          { label: t('nav.knowledge'), to: '/knowledge' },
          { label: pick(article.title) },
        ]}
        backTo="/knowledge"
      />

      <article className="km-card p-6 sm:p-8 space-y-5">
        <span className="km-badge bg-light-green text-primary">{pick(article.categoryLabel)}</span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-primary-dark">{pick(article.title)}</h1>
        <p className="text-base font-medium text-gray-700">{pick(article.summary)}</p>

        <div className="space-y-3 text-sm sm:text-base text-gray-700 leading-relaxed border-t border-green-900/10 pt-4">
          {(article.content?.[lang] || article.content?.en || []).map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="rounded-2xl bg-cream p-5 border border-green-900/10">
          <h2 className="text-base font-extrabold text-primary mb-2.5">
            {lang === 'gu' ? 'ખેતરમાં અપનાવવાના પગલાં' : 'Practical Steps'}
          </h2>
          <ul className="space-y-2 text-sm text-gray-800">
            {(article.practicalSteps?.[lang] || article.practicalSteps?.en || []).map((step, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        {article.relatedCrops?.length > 0 && (
          <div className="flex flex-wrap gap-2 items-center text-xs">
            <span className="font-bold text-gray-600">{lang === 'gu' ? 'સંબંધિત પાક:' : 'Related Crops:'}</span>
            {article.relatedCrops.map((slug) => {
              const c = crops.find((x) => x.slug === slug);
              return (
                <Link key={slug} to={`/crops/${slug}`} className="km-badge bg-light-green text-primary hover:underline">
                  {c ? pick(c.name) : slug}
                </Link>
              );
            })}
          </div>
        )}

        {article.sourceRefs?.length > 0 && (
          <div className="border-t border-green-900/10 pt-4 text-xs flex flex-wrap gap-3">
            <span className="font-bold text-primary">{t('common.sources')}:</span>
            {article.sourceRefs.map((ref, i) => (
              <a key={i} href={ref.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary font-semibold hover:underline">
                {ref.organization} <ExternalLink className="h-3 w-3" />
              </a>
            ))}
          </div>
        )}
      </article>
    </div>
  );
}
