import { useState, useEffect } from 'react';
import AnimeGrid from '../components/AnimeGrid';
import SortBar from '../components/SortBar';
import { useLanguage } from '../context/LanguageContext';

const DEFAULT_SORT_KEY = 'newest';

function sortLocally(animes, sortKey) {
  return [...animes].sort((a, b) => {
    switch (sortKey) {
      case 'airing':
        return (b.airing === true) - (a.airing === true);
      case 'finished':
        return (a.airing === true) - (b.airing === true);
      case 'score':
        return (b.score || 0) - (a.score || 0);
      case 'scoreAsc':
        return (a.score || 0) - (b.score || 0);
      case 'popularity':
        return (b.members || 0) - (a.members || 0);
      case 'newest':
        return new Date(b.aired?.from || 0) - new Date(a.aired?.from || 0);
      case 'oldest':
        return new Date(a.aired?.from || 0) - new Date(b.aired?.from || 0);
      default:
        return 0;
    }
  });
}

export default function Seasonal() {
  const { t } = useLanguage();
  const [allAnimes, setAllAnimes] = useState([]);
  const [displayAnimes, setDisplayAnimes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasNextPage, setHasNextPage] = useState(true);
  const [activeSort, setActiveSort] = useState(DEFAULT_SORT_KEY);

  const fetchPage = async (pageNumber, append = false) => {
    try {
      if (!append) { setLoading(true); }
      else setLoadingMore(true);

      const response = await fetch(`https://api.jikan.moe/v4/seasons/now?page=${pageNumber}`);
      if (!response.ok) throw new Error(t('common', 'error'));
      const data = await response.json();

      setAllAnimes(prev => {
        const combined = append ? [...prev, ...data.data] : data.data;
        return combined;
      });
      setHasNextPage(data.pagination?.has_next_page ?? false);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    setPage(1);
    setAllAnimes([]);
    fetchPage(1, false);
  }, []); // eslint-disable-line

  // Re-sort whenever allAnimes or activeSort changes
  useEffect(() => {
    setDisplayAnimes(sortLocally(allAnimes, activeSort));
  }, [allAnimes, activeSort]);

  const handleSortChange = (key) => {
    setActiveSort(key);
  };

  const loadMore = () => {
    if (hasNextPage && !loadingMore) {
      const next = page + 1;
      setPage(next);
      fetchPage(next, true);
    }
  };

  return (
    <>
      <div className="container">
        <SortBar activeSort={activeSort} onSortChange={handleSortChange} />
      </div>

      <AnimeGrid title={t('nav', 'seasonal')} animes={displayAnimes} loading={loading} error={error} />

      {!loading && !error && displayAnimes.length > 0 && hasNextPage && (
        <div className="container" style={{ display: 'flex', justifyContent: 'center', marginBottom: '4rem' }}>
          <button
            className="btn btn-secondary glass-panel"
            onClick={loadMore}
            disabled={loadingMore}
            style={{ minWidth: '220px' }}
          >
            {loadingMore ? t('common', 'loadMoreLoading') : t('common', 'loadMore')}
          </button>
        </div>
      )}
    </>
  );
}
