import AnimeCard from './AnimeCard';
import { useLanguage } from '../context/LanguageContext';
import './AnimeGrid.css';

export default function AnimeGrid({ title, animes, loading, error }) {
  const { t } = useLanguage();

  if (loading) {
    return (
      <section className="container section">
        <h2 className="section-title">{title}</h2>
        <div className="loader-container">
          <div className="loader"></div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="container section">
        <h2 className="section-title">{title}</h2>
        <div className="error-message">
          <p>{t('common', 'error')} {error}</p>
        </div>
      </section>
    );
  }

  if (!animes || animes.length === 0) {
    return (
      <section className="container section">
        <h2 className="section-title">{title}</h2>
        <p className="empty-message">{t('home', 'noResults')}</p>
      </section>
    );
  }

  return (
    <section className="container section">
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
        <a href="#" className="view-all">{t('common', 'viewAll')}</a>
      </div>
      <div className="anime-grid">
        {animes.map((anime) => (
          <AnimeCard key={anime.mal_id} anime={anime} />
        ))}
      </div>
    </section>
  );
}
