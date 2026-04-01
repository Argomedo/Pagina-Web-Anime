import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Play, Calendar, Tv2, Loader2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTranslate } from '../hooks/useTranslate';
import './AnimeDetail.css';

export default function AnimeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, language } = useLanguage();

  const [anime, setAnime] = useState(null);
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Auto-translate synopsis using MyMemory API
  const { translated: translatedSynopsis, translating } = useTranslate(
    anime?.synopsis || '',
    language
  );

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const animeRes = await fetch(`https://api.jikan.moe/v4/anime/${id}/full`);
        if (!animeRes.ok) throw new Error('Failed to fetch anime details');
        const animeData = await animeRes.json();
        setAnime(animeData.data);

        await new Promise(resolve => setTimeout(resolve, 500));

        const charsRes = await fetch(`https://api.jikan.moe/v4/anime/${id}/characters`);
        if (charsRes.ok) {
          const charsData = await charsRes.json();
          setCharacters(charsData.data.slice(0, 12));
        }
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
        <div className="loader"></div>
        <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>{t('common', 'loading')}</p>
      </div>
    );
  }

  if (error || !anime) {
    return (
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
        <h2 className="error-message">{t('common', 'error')} {error}</h2>
        <button className="btn btn-primary" onClick={() => navigate('/')}>{t('common', 'backToHome')}</button>
      </div>
    );
  }

  // Custom trailers — use youtube-nocookie.com to avoid Brave CAPTCHA loop
  const customTrailers = {
    "61469": "https://www.youtube-nocookie.com/embed/b51C8AbRDGU",
    "5114": "https://www.youtube-nocookie.com/embed/kx0nBaS_q50"
  };

  let videoApi = anime.trailer?.embed_url;
  if (videoApi) {
    videoApi = videoApi.replace('www.youtube.com', 'www.youtube-nocookie.com');
  }
  const videoDefinitivo = customTrailers[id] || videoApi;
  const hasTrailer = !!videoDefinitivo;

  // Translate status badge from English API value
  const statusMap = t('detail', 'statusMap');
  const translatedStatus = statusMap[anime.status] || anime.status;

  const seasonLabel = anime.season
    ? `${anime.season.charAt(0).toUpperCase() + anime.season.slice(1)} ${anime.year}`
    : anime.year || 'N/A';

  return (
    <div className="anime-detail-page">
      <div className="detail-backdrop">
        <img src={anime.images.jpg.large_image_url} alt={anime.title} className="backdrop-img" />
        <div className="backdrop-overlay"></div>
      </div>

      <div className="container detail-content">
        <button className="back-btn glass-panel" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
          {t('common', 'back')}
        </button>

        <div className="detail-hero">
          <div className="detail-poster">
            <img src={anime.images.jpg.large_image_url} alt={anime.title} />
          </div>

          <div className="detail-info">
            <div className="detail-badge">{translatedStatus}</div>
            <h1 className="detail-title">{anime.title}</h1>
            {(anime.title_english || anime.title_japanese) && (
              <h2 className="detail-subtitle">{anime.title_english || anime.title_japanese}</h2>
            )}

            <div className="detail-meta">
              <span className="meta-pill score">
                <Star size={16} fill="currentColor" />
                {anime.score ?? 'N/A'}
              </span>
              <span className="meta-pill">
                <Tv2 size={16} /> {anime.type}
              </span>
              <span className="meta-pill">
                <Play size={16} />
                {anime.episodes
                  ? `${anime.episodes} ${t('detail', 'episodes')}`
                  : t('home', 'ongoing')}
              </span>
              <span className="meta-pill">
                <Calendar size={16} /> {seasonLabel}
              </span>
            </div>

            {anime.genres?.length > 0 && (
              <div className="detail-genres">
                {anime.genres.map(g => (
                  <span key={g.mal_id} className="genre-tag">{g.name}</span>
                ))}
              </div>
            )}

            {anime.synopsis && (
              <div className="detail-synopsis-block">
                <h3 className="synopsis-label">
                  {t('detail', 'synopsis')}
                  {translating && (
                    <span className="translating-badge">
                      <Loader2 size={12} className="spin-icon" />
                      Traduciendo...
                    </span>
                  )}
                </h3>
                <p className="detail-synopsis">{translatedSynopsis || anime.synopsis}</p>
              </div>
            )}
          </div>
        </div>

        {hasTrailer && (
          <section className="detail-section">
            <h3 className="section-heading">{t('detail', 'officialTrailer')}</h3>
            <div className="video-container glass-panel">
              <iframe
                src={videoDefinitivo}
                title="Trailer"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </section>
        )}

        {characters.length > 0 && (
          <section className="detail-section">
            <h3 className="section-heading">{t('detail', 'castCharacters')}</h3>
            <div className="character-grid">
              {characters.map((charData, idx) => {
                const roleMap = t('detail', 'role');
                const translatedRole = roleMap[charData.role] || charData.role;
                const jaVA = charData.voice_actors?.find(va => va.language === 'Japanese');
                const va = jaVA || charData.voice_actors?.[0];

                return (
                  <div key={idx} className="character-card glass-panel">
                    <div className="character-img-wrapper">
                      <img
                        src={charData.character.images.jpg.image_url}
                        alt={charData.character.name}
                      />
                    </div>
                    <div className="character-info">
                      <h4 className="char-name">{charData.character.name}</h4>
                      <p className="char-role">{translatedRole}</p>
                      {va && (
                        <div className="va-info">
                          <span className="va-label">{t('detail', 'voiceActor')}</span>
                          <span className="va-name">{va.person.name}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
