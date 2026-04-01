import { useState, useEffect } from 'react';
import CharacterRankCard from '../components/CharacterRankCard';
import { useLanguage } from '../context/LanguageContext';

export default function TopCharacters() {
  const { t } = useLanguage();
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasNextPage, setHasNextPage] = useState(true);

  const fetchCharacters = async (pageNumber) => {
    try {
      if (pageNumber === 1) { setLoading(true); setCharacters([]); }
      else setLoadingMore(true);

      const response = await fetch(`https://api.jikan.moe/v4/top/characters?page=${pageNumber}`);
      if (!response.ok) throw new Error(t('common', 'error'));
      const data = await response.json();

      setCharacters(prev => pageNumber === 1 ? data.data : [...prev, ...data.data]);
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
    fetchCharacters(1);
  }, []); // eslint-disable-line

  const loadMore = () => {
    if (hasNextPage && !loadingMore) {
      const next = page + 1;
      setPage(next);
      fetchCharacters(next);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      <h1 style={{ marginBottom: '2rem', fontSize: '2rem', color: 'var(--text-color)' }}>
        {t('nav', 'topCharacters')}
      </h1>

      {loading && page === 1 ? (
        <div style={{ textAlign: 'center', padding: '4rem 0' }}>
          <div className="loader"></div>
          <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>{t('common', 'loading')}</p>
        </div>
      ) : error ? (
        <div style={{ textAlign: 'center', padding: '4rem 0' }}>
          <h2 className="error-message">{t('common', 'error')} {error}</h2>
        </div>
      ) : (
        <div className="characters-ranking-list">
          {characters.map((char, index) => (
            <CharacterRankCard key={char.mal_id} character={char} rank={index + 1} />
          ))}
        </div>
      )}

      {!loading && !error && characters.length > 0 && hasNextPage && (
        <div style={{ display: 'flex', justifyContent: 'center', margin: '3rem 0' }}>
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
    </div>
  );
}
