import { Link } from 'react-router-dom';
import {
  Sprout,
  Bug,
  Layers,
  Droplets,
  Beaker,
  TrendingUp,
  Calendar,
  Calculator,
  Landmark,
  BookOpen,
  FlaskConical,
  School,
  ArrowRight,
  HeartPulse,
  Coins,
  Smile,
  Sun,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { projectConfig } from '../data/projectConfig';
import { crops } from '../data/crops';
import { diseasesData } from '../data/diseases';
import { soilsData } from '../data/soils';
import { articlesData } from '../data/articles';
import { farmingTipsData } from '../data/tips';
import { FeatureCard } from '../components/FeatureCard';
import { SearchBar } from '../components/SearchBar';

export function Home() {
  const { t, pick, lang } = useLanguage();

  const totalCrops = crops.length;
  const totalDiseases = diseasesData.length;
  const totalSoils = soilsData.length;
  const totalArticles = articlesData.length;

  const pillarIcons = { sehat: HeartPulse, barkat: Coins, mushkurahat: Smile };
  const pillarStyles = {
    sehat: 'bg-light-green text-primary border-green-200',
    barkat: 'bg-amber-50 text-earth border-amber-200',
    mushkurahat: 'bg-sky-50 text-sky-900 border-sky-200',
  };

  const features = [
    {
      to: '/recommendation',
      icon: Sprout,
      color: 'bg-light-green text-primary',
      title: t('nav.recommendation'),
      desc: lang === 'gu' ? 'જમીન, ઋતુ અને પાણી મુજબ યોગ્ય પાકની પસંદગી.' : 'Rule-based crop matching using soil, season, and water.',
    },
    {
      to: '/crops',
      icon: BookOpen,
      color: 'bg-emerald-100 text-emerald-800',
      title: t('nav.crops'),
      desc: lang === 'gu' ? `${totalCrops} ગુજરાતી પાકોની સંપૂર્ણ વિગતવાર માહિતી.` : `Explore ${totalCrops} Gujarat crop profiles & practices.`,
    },
    {
      to: '/diseases',
      icon: Bug,
      color: 'bg-amber-100 text-amber-800',
      title: t('nav.diseases'),
      desc: lang === 'gu' ? 'લક્ષણો પસંદ કરી સંભવિત રોગ અને બચાવના ઉપાયો જુઓ.' : 'Symptom-based matching with preventive & non-chemical care.',
    },
    {
      to: '/soil',
      icon: Layers,
      color: 'bg-orange-100 text-earth',
      title: t('nav.soil'),
      desc: lang === 'gu' ? 'જમીનના પ્રકાર, pH સ્કેલ અને બે જમીનની સરખામણી.' : 'Soil types, interactive pH slider (0–14) & comparison.',
    },
    {
      to: '/fertilizers',
      icon: Beaker,
      color: 'bg-lime-100 text-lime-800',
      title: t('nav.fertilizers'),
      desc: lang === 'gu' ? 'પોષક તત્વો, સેન્દ્રિય ખાતર અને ઉણપ શોધક.' : 'Nutrients, fertilizers, organic options & deficiency finder.',
    },
    {
      to: '/irrigation',
      icon: Droplets,
      color: 'bg-sky-100 text-sky-800',
      title: t('nav.irrigation'),
      desc: lang === 'gu' ? 'ટપક, ફુવારા, મલ્ચિંગ અને પાણી ગણતરી.' : 'Water conservation methods & irrigation calculators.',
    },
    {
      to: '/market-prices',
      icon: TrendingUp,
      color: 'bg-teal-100 text-teal-800',
      title: t('nav.market'),
      desc: lang === 'gu' ? 'ગુજરાતના બજારોના શૈક્ષણિક નમૂના ભાવ અને ચાર્ટ.' : 'Sample historical APMC prices & comparison charts.',
    },
    {
      to: '/calendar',
      icon: Calendar,
      color: 'bg-cyan-100 text-cyan-800',
      title: t('nav.calendar'),
      desc: lang === 'gu' ? 'ખરીફ, રવી અને જાયદ માટે ૧૨ મહિનાનું કેલેન્ડર.' : '12-month Gujarat sowing, harvesting & care calendar.',
    },
    {
      to: '/calculators',
      icon: Calculator,
      color: 'bg-indigo-100 text-indigo-800',
      title: t('nav.calculators'),
      desc: lang === 'gu' ? 'નફો, બિયારણ, જમીન માપ, ખાતર અને બ્રેક-ઈવન ભાવ.' : 'Profit, seed rate, land converter & break-even tools.',
    },
    {
      to: '/schemes',
      icon: Landmark,
      color: 'bg-rose-100 text-rose-800',
      title: t('nav.schemes'),
      desc: lang === 'gu' ? 'PM-KISAN, સોઈલ હેલ્થ કાર્ડ અને i-Khedut લિંક્સ.' : 'PM-KISAN, PMFBY, KCC, Soil Health Card & i-Khedut.',
    },
    {
      to: '/knowledge',
      icon: BookOpen,
      color: 'bg-yellow-100 text-amber-900',
      title: t('nav.knowledge'),
      desc: lang === 'gu' ? 'સજીવ ખેતી, પાણી બચત અને સંગ્રહ અંગે લેખો.' : 'Practical guides on organic farming, IPM & storage.',
    },
    {
      to: '/science',
      icon: FlaskConical,
      color: 'bg-purple-100 text-purple-800',
      title: t('nav.science'),
      desc: lang === 'gu' ? 'વિજ્ઞાન પ્રદર્શન માટે નિયમ-આધારિત તર્ક અને ગણિત.' : 'Rule-based logic, workflow & agricultural math.',
    },
  ];

  return (
    <div className="fade-in-up">
      {/* Hero */}
      <section className="bg-gradient-to-br from-light-green/80 via-cream to-amber-50/70 border-b border-green-900/10">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs sm:text-sm font-extrabold text-earth border border-amber-300 shadow-sm">
                <School className="h-4 w-4 text-primary" />
                {pick(projectConfig.presentedBy)}
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-primary-dark leading-tight">
                {pick(projectConfig.title)}
              </h1>
              <p className="text-xl sm:text-2xl font-extrabold text-earth">
                {pick(projectConfig.subtitle)}
              </p>
              <p className="text-sm sm:text-base font-bold text-primary bg-light-green/80 inline-block rounded-xl px-3.5 py-1.5">
                {pick(projectConfig.tagline)}
              </p>

              <p className="text-sm sm:text-base text-gray-700 leading-relaxed max-w-xl">
                {t('home.intro')}
              </p>

              <SearchBar className="max-w-xl pt-1" />

              <div className="pt-2 flex flex-wrap gap-3">
                <Link to="/recommendation" className="km-btn-primary text-base px-6 py-3.5">
                  {t('home.getStarted')}
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link to="/crops" className="km-btn-outline text-base px-6 py-3.5">
                  {t('home.exploreCrops')}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-card-hover border-4 border-white">
                <img
                  src="https://res.cloudinary.com/urzka7oz/image/upload/v1797260824/WhatsApp_Image_2026-12-14_at_5.38.42_PM.jpg"
                  alt={pick(projectConfig.title)}
                  className="w-full h-auto object-cover"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/images/hero-farm.svg';
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Core Pillars: Sehat, Barkat, Mushkurahat */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projectConfig.pillars.map((p) => {
            const Icon = pillarIcons[p.key] || Sun;
            return (
              <div key={p.key} className={`km-card p-6 border-2 ${pillarStyles[p.key]}`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-11 w-11 rounded-2xl bg-white shadow-sm flex items-center justify-center">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl font-extrabold">{pick(p.title)}</h2>
                </div>
                <p className="text-sm leading-relaxed opacity-90">{pick(p.desc)}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Dynamic Dataset Stats */}
      <section className="bg-primary-dark text-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-lg sm:text-xl font-extrabold text-green-200 mb-6">
            {t('home.statsTitle')}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { val: totalCrops, label: t('home.totalCrops') },
              { val: totalDiseases, label: t('home.totalDiseases') },
              { val: totalSoils, label: t('home.totalSoils') },
              { val: totalArticles, label: t('home.totalArticles') },
            ].map((stat, idx) => (
              <div key={idx} className="rounded-2xl bg-primary/70 border border-green-700 p-5">
                <div className="text-3xl sm:text-4xl font-extrabold text-golden">{stat.val}</div>
                <div className="mt-1 text-xs sm:text-sm font-semibold text-green-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Modules */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-primary-dark text-center mb-8">
          {t('home.featuresTitle')}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {features.map((f) => (
            <FeatureCard key={f.to} {...f} />
          ))}
        </div>
      </section>

      {/* Seasonal Tips */}
      <section className="bg-white/80 border-t border-green-900/5 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-primary-dark mb-6">{t('home.tipsTitle')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {farmingTipsData.map((tip) => (
              <article key={tip.slug} className="km-card p-5 border-l-4 border-l-secondary">
                <span className="km-badge bg-light-green text-primary mb-2">
                  {tip.season === 'all' ? t('common.all') : t(`common.seasons.${tip.season}`)}
                </span>
                <h3 className="text-base font-bold text-ink">{pick(tip.title)}</h3>
                <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">{pick(tip.content)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
