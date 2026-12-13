import { Link } from 'react-router-dom';
import { School, HeartPulse, Coins, Smile, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { projectConfig } from '../data/projectConfig';
import { crops } from '../data/crops';
import { diseasesData } from '../data/diseases';
import { soilsData } from '../data/soils';
import { articlesData } from '../data/articles';
import { PageHeader } from '../components/StatusState';

export function About() {
  const { t, pick, lang } = useLanguage();
  const icons = { sehat: HeartPulse, barkat: Coins, mushkurahat: Smile };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 fade-in-up space-y-8">
      <PageHeader icon={School} title={t('aboutPage.title')} subtitle={t('aboutPage.subtitle')} />

      <section className="km-card p-6 sm:p-8 bg-gradient-to-br from-light-green/70 to-cream border-2 border-primary/15 space-y-3">
        <div className="text-sm font-extrabold text-earth">{pick(projectConfig.presentedBy)}</div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-primary-dark">{pick(projectConfig.title)}</h2>
        <div className="text-lg font-bold text-primary">{pick(projectConfig.subtitle)}</div>
        <p className="text-base font-bold text-earth">{pick(projectConfig.tagline)}</p>
        <p className="text-sm sm:text-base text-gray-700 leading-relaxed pt-2">
          {lang === 'gu'
            ? 'ઝેર પ્રાથમિક શાળાના વિદ્યાર્થીઓ દ્વારા તૈયાર કરાયેલ આ વિજ્ઞાન પ્રદર્શન પ્રોજેક્ટનો હેતુ ખેડૂતોને સરળ ગુજરાતી અને અંગ્રેજી ભાષામાં પાક પસંદગી, જમીન માહિતી, રોગ-ઓળખ, સિંચાઈ બચત અને ખેતી ગણતરીઓ એક જ જગ્યાએ ઉપલબ્ધ કરાવવાનો છે. આ વેબસાઈટ સંપૂર્ણપણે ઓફલાઈન અને નિયમ-આધારિત તર્ક પર ચાલે છે.'
            : 'Created by students of Zer Prathmik Shala for the school science exhibition, this bilingual platform brings crop guidance, soil knowledge, symptom-based disease lookup, water conservation tools, and farm calculators together in a fast, offline-ready web application.'}
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {projectConfig.pillars.map((p) => {
          const Icon = icons[p.key];
          return (
            <div key={p.key} className="km-card p-6">
              <Icon className="h-7 w-7 text-primary mb-2" />
              <h3 className="text-lg font-extrabold text-primary-dark">{pick(p.title)}</h3>
              <p className="text-sm text-gray-600 mt-1.5 leading-relaxed">{pick(p.desc)}</p>
            </div>
          );
        })}
      </div>

      <section className="km-card p-6">
        <h3 className="text-lg font-extrabold text-primary-dark mb-4">
          {lang === 'gu' ? 'પ્રોજેક્ટમાં સમાવિષ્ટ માહિતી' : 'Included Local Datasets'}
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center text-sm">
          <div className="rounded-xl bg-cream p-4"><div className="text-2xl font-extrabold text-primary">{crops.length}</div><div>{t('home.totalCrops')}</div></div>
          <div className="rounded-xl bg-cream p-4"><div className="text-2xl font-extrabold text-primary">{diseasesData.length}</div><div>{t('home.totalDiseases')}</div></div>
          <div className="rounded-xl bg-cream p-4"><div className="text-2xl font-extrabold text-primary">{soilsData.length}</div><div>{t('home.totalSoils')}</div></div>
          <div className="rounded-xl bg-cream p-4"><div className="text-2xl font-extrabold text-primary">{articlesData.length}</div><div>{t('home.totalArticles')}</div></div>
        </div>
        <div className="mt-5">
          <Link to="/science" className="km-btn-primary text-sm">
            {t('nav.science')} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
