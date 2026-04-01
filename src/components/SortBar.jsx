/**
 * SortBar — now only passes the sort KEY to the parent, 
 * which uses buildSortUrl() to build the correct API URL.
 */
import { useLanguage } from '../context/LanguageContext';
import './SortBar.css';

const SORT_OPTIONS = [
  { key: 'popularity' },
  { key: 'score' },
  { key: 'scoreAsc' },
  { key: 'newest' },
  { key: 'oldest' },
  { key: 'airing' },
  { key: 'finished' },
];

export default function SortBar({ activeSort, onSortChange }) {
  const { t } = useLanguage();

  return (
    <div className="sort-bar">
      <span className="sort-label">{t('common', 'sortBy')}</span>
      <div className="sort-options">
        {SORT_OPTIONS.map((opt) => (
          <button
            key={opt.key}
            className={`sort-chip ${activeSort === opt.key ? 'active' : ''}`}
            onClick={() => onSortChange(opt.key)}
          >
            {t('sort', opt.key)}
          </button>
        ))}
      </div>
    </div>
  );
}
