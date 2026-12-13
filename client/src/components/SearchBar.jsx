import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { globalSearch } from '../utils/search';

const GROUP_LABELS = {
  crops: { en: 'Crops', gu: 'પાક' },
  diseases: { en: 'Diseases & Pests', gu: 'રોગ અને જીવાત' },
  soils: { en: 'Soils', gu: 'જમીન' },
  fertilizers: { en: 'Fertilizers', gu: 'ખાતર' },
  articles: { en: 'Knowledge Articles', gu: 'જ્ઞાન લેખો' },
  schemes: { en: 'Government Schemes', gu: 'સરકારી યોજનાઓ' },
};

export function SearchBar({ className = '' }) {
  const { t, pick, lang } = useLanguage();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const boxRef = useRef(null);

  const results = globalSearch(query);

  useEffect(() => {
    const onOutside = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const handleSelect = (to) => {
    setOpen(false);
    setQuery('');
    navigate(to);
  };

  return (
    <div ref={boxRef} className={`relative ${className}`}>
      <div className="relative">
        <Search className="h-4 w-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          placeholder={t('common.globalSearchPlaceholder')}
          className="km-input pl-10 pr-9"
          aria-label={t('common.search')}
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {open && query.trim().length > 0 && (
        <div className="absolute left-0 right-0 mt-2 max-h-96 overflow-y-auto rounded-2xl bg-white p-3 shadow-xl border border-green-900/15 z-50">
          {results.total === 0 ? (
            <div className="p-4 text-center text-sm text-gray-500">{t('common.noResults')}</div>
          ) : (
            <div className="space-y-3">
              {Object.entries(results.groups).map(([groupKey, items]) => {
                if (!items || items.length === 0) return null;
                return (
                  <div key={groupKey}>
                    <div className="px-2 py-1 text-xs font-extrabold uppercase tracking-wider text-primary bg-light-green/50 rounded-lg mb-1">
                      {GROUP_LABELS[groupKey]?.[lang] || groupKey} ({items.length})
                    </div>
                    <div className="divide-y divide-gray-100">
                      {items.map((item) => (
                        <button
                          key={`${groupKey}-${item.id}`}
                          type="button"
                          onClick={() => handleSelect(item.to)}
                          className="w-full text-left px-3 py-2 rounded-lg hover:bg-cream transition flex flex-col"
                        >
                          <span className="text-sm font-bold text-ink">{pick(item.title)}</span>
                          {item.subtitle && (
                            <span className="text-xs text-gray-500 truncate">{pick(item.subtitle)}</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
