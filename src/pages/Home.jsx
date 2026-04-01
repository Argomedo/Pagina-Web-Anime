import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import Hero from '../components/Hero';
import AnimeGrid from '../components/AnimeGrid';
import SortBar from '../components/SortBar';
import { useLanguage } from '../context/LanguageContext';
import { buildSortUrl } from '../utils/sortUtils';

const DEFAULT_SORT_KEY = 'popularity';

export default function Home() {
  const [searchParams] = useSearchParams();
  const queryParam = searchParams.get('q') || '';
  const { t } = useLanguage();

  const [topAnime, setTopAnime] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);
  const [error, setError] = useState(null);

  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasNextPage, setHasNextPage] = useState(true);

  const [activeSort, setActiveSort] = useState(DEFAULT_SORT_KEY);

  const fetchTopAnime = useCallback(async (pageNumber, sortKey) => {
    try {
      if (pageNumber === 1) { setLoading(true); setTopAnime([]); setError(null); }
      else setLoadingMore(true);

      const url = buildSortUrl(sortKey, pageNumber);
      const response = await fetch(url);
      if (!response.ok) throw new Error(t('common', 'error'));
      const data = await response.json();

      if (pageNumber === 1) setTopAnime(data.data);
      else setTopAnime(prev => [...prev, ...data.data]);

      setHasNextPage(data.pagination?.has_next_page ?? false);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [t]);

  // Re-fetch when sort changes
  useEffect(() => {
    setPage(1);
    fetchTopAnime(1, activeSort);
  }, [activeSort]); // eslint-disable-line

  // Search
  useEffect(() => {
    const fetchSearch = async () => {
      if (!queryParam) return;
      try {
        setSearchLoading(true);
        const response = await fetch(`https://api.jikan.moe/v4/anime?q=${encodeURIComponent(queryParam)}&limit=25`);
        if (!response.ok) throw new Error(t('common', 'error'));
        const data = await response.json();
        setSearchResults(data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setSearchLoading(false);
      }
    };
    fetchSearch();
  }, [queryParam]); // eslint-disable-line

  const handleSortChange = (key) => {
    setActiveSort(key);
  };

  const loadMore = () => {
    if (hasNextPage && !loadingMore) {
      const next = page + 1;
      setPage(next);
      fetchTopAnime(next, activeSort);
    }
  };

  const featuredAnime = topAnime.length > 0 ? topAnime[0] : null;

  return (
    <>
      {!queryParam ? (
        <>
          <Hero featured={featuredAnime} />

          <div className="container">
            <SortBar activeSort={activeSort} onSortChange={handleSortChange} />
          </div>

          <AnimeGrid
            title={t('home', 'trending')}
            animes={topAnime.slice(1)}
            loading={loading}
            error={error}
          />

          {!loading && !error && topAnime.length > 0 && hasNextPage && (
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
      ) : (
        <AnimeGrid
          title={`${t('home', 'searchResults')} "${queryParam}"`}
          animes={searchResults}
          loading={searchLoading}
          error={null}
        />
      )}
    </>
  );
}
