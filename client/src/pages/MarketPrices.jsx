import { useMemo, useState } from 'react';
import { TrendingUp } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { useLanguage } from '../context/LanguageContext';
import { marketPrices } from '../data/marketPrices';
import { formatINR } from '../utils/calculators';
import { PageHeader, InfoBanner, EmptyState } from '../components/StatusState';

export function MarketPrices() {
  const { t, pick, lang } = useLanguage();
  const [cropFilter, setCropFilter] = useState('all');
  const [districtFilter, setDistrictFilter] = useState('all');
  const [marketFilter, setMarketFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date_desc');

  const cropsList = useMemo(() => {
    const map = new Map();
    marketPrices.forEach((m) => map.set(m.cropSlug, m.cropName));
    return [...map.entries()];
  }, []);

  const districtsList = useMemo(
    () => [...new Set(marketPrices.map((m) => m.district))].sort(),
    []
  );
  const marketsList = useMemo(
    () => [...new Set(marketPrices.map((m) => m.market))].sort(),
    []
  );

  const filtered = useMemo(() => {
    const rows = marketPrices.filter((r) => {
      const cOk = cropFilter === 'all' || r.cropSlug === cropFilter;
      const dOk = districtFilter === 'all' || r.district === districtFilter;
      const mOk = marketFilter === 'all' || r.market === marketFilter;
      return cOk && dOk && mOk;
    });

    return [...rows].sort((a, b) => {
      if (sortBy === 'price_desc') return b.modalPrice - a.modalPrice;
      if (sortBy === 'price_asc') return a.modalPrice - b.modalPrice;
      return b.recordDate.localeCompare(a.recordDate);
    });
  }, [cropFilter, districtFilter, marketFilter, sortBy]);

  const stats = useMemo(() => {
    if (filtered.length === 0) return { high: 0, low: 0, avg: 0 };
    const vals = filtered.map((r) => r.modalPrice);
    const high = Math.max(...vals);
    const low = Math.min(...vals);
    const avg = Math.round(vals.reduce((s, v) => s + v, 0) / vals.length);
    return { high, low, avg };
  }, [filtered]);

  const chartData = useMemo(
    () =>
      filtered.slice(0, 10).map((r) => ({
        label: `${pick(r.cropName)} (${r.market})`,
        min: r.minPrice,
        modal: r.modalPrice,
        max: r.maxPrice,
      })),
    [filtered, pick]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 fade-in-up space-y-6">
      <PageHeader
        icon={TrendingUp}
        title={t('marketPage.title')}
        subtitle={t('marketPage.subtitle')}
        badge={t('common.sampleBadge')}
      />

      <InfoBanner variant="amber">
        <strong>{t('marketPage.disclaimer')}</strong>
      </InfoBanner>

      {/* Filters */}
      <div className="km-card p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <select className="km-input" value={cropFilter} onChange={(e) => setCropFilter(e.target.value)}>
          <option value="all">{lang === 'gu' ? 'બધા પાક' : 'All Crops'}</option>
          {cropsList.map(([slug, name]) => (
            <option key={slug} value={slug}>{pick(name)}</option>
          ))}
        </select>

        <select className="km-input" value={districtFilter} onChange={(e) => setDistrictFilter(e.target.value)}>
          <option value="all">{lang === 'gu' ? 'બધા જિલ્લા' : 'All Districts'}</option>
          {districtsList.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>

        <select className="km-input" value={marketFilter} onChange={(e) => setMarketFilter(e.target.value)}>
          <option value="all">{lang === 'gu' ? 'બધા બજાર' : 'All Markets'}</option>
          {marketsList.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>

        <select className="km-input" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="date_desc">{lang === 'gu' ? 'તાજેતરની તારીખ' : 'Latest Reporting Date'}</option>
          <option value="price_desc">{lang === 'gu' ? 'વધુ મોડલ ભાવ' : 'Highest Modal Price'}</option>
          <option value="price_asc">{lang === 'gu' ? 'ઓછો મોડલ ભાવ' : 'Lowest Modal Price'}</option>
        </select>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="km-card p-5 bg-light-green/50">
          <div className="text-xs font-bold text-primary">{t('marketPage.highest')}</div>
          <div className="text-2xl font-extrabold text-primary-dark mt-1">{formatINR(stats.high)}</div>
        </div>
        <div className="km-card p-5 bg-amber-50">
          <div className="text-xs font-bold text-earth">{t('marketPage.lowest')}</div>
          <div className="text-2xl font-extrabold text-earth mt-1">{formatINR(stats.low)}</div>
        </div>
        <div className="km-card p-5 bg-sky-50">
          <div className="text-xs font-bold text-sky-900">{t('marketPage.average')}</div>
          <div className="text-2xl font-extrabold text-sky-900 mt-1">{formatINR(stats.avg)}</div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          <section className="km-card p-6">
            <h2 className="text-lg font-extrabold text-primary-dark mb-4">
              {lang === 'gu' ? 'બજાર ભાવ સરખામણી ચાર્ટ (₹ / ક્વિન્ટલ)' : 'Price Comparison Chart (₹ / Quintal)'}
            </h2>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(v) => formatINR(v)} />
                  <Legend />
                  <Bar dataKey="min" name={lang === 'gu' ? 'લઘુત્તમ' : 'Min'} fill="#92400E" />
                  <Bar dataKey="modal" name={lang === 'gu' ? 'મોડલ' : 'Modal'} fill="#166534" />
                  <Bar dataKey="max" name={lang === 'gu' ? 'મહત્તમ' : 'Max'} fill="#EAB308" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="km-card overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-cream text-left text-xs font-bold uppercase text-gray-600">
                <tr>
                  <th className="px-4 py-3">{lang === 'gu' ? 'પાક' : 'Crop'}</th>
                  <th className="px-4 py-3">{lang === 'gu' ? 'જિલ્લો' : 'District'}</th>
                  <th className="px-4 py-3">{lang === 'gu' ? 'બજાર' : 'Market'}</th>
                  <th className="px-4 py-3 text-right">{lang === 'gu' ? 'લઘુત્તમ' : 'Min'}</th>
                  <th className="px-4 py-3 text-right">{lang === 'gu' ? 'મહત્તમ' : 'Max'}</th>
                  <th className="px-4 py-3 text-right">{lang === 'gu' ? 'મોડલ ભાવ' : 'Modal'}</th>
                  <th className="px-4 py-3">{lang === 'gu' ? 'તારીખ' : 'Date'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {filtered.map((row) => (
                  <tr key={row.id} className="hover:bg-green-50/40">
                    <td className="px-4 py-3 font-bold text-ink">{pick(row.cropName)}</td>
                    <td className="px-4 py-3 text-gray-700">{row.district}</td>
                    <td className="px-4 py-3 text-gray-700">{pick(row.marketName)}</td>
                    <td className="px-4 py-3 text-right">{formatINR(row.minPrice)}</td>
                    <td className="px-4 py-3 text-right">{formatINR(row.maxPrice)}</td>
                    <td className="px-4 py-3 text-right font-extrabold text-primary">{formatINR(row.modalPrice)}</td>
                    <td className="px-4 py-3 text-xs text-gray-500">{row.recordDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}
    </div>
  );
}
