import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Loader2, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTranslate } from '../hooks/useTranslate';
import './CharacterDetail.css';

export default function CharacterDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, language } = useLanguage();

  const [character, setCharacter] = useState(null);
  const [animeography, setAnimeography] = useState([]);
  const [voices, setVoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // MyMemory translation for character about
  const { translated: translatedAbout, translating } = useTranslate(
    character?.about || '',
    language
  );

  useEffect(() => {
    const fetchCharacterData = async () => {
      try {
        setLoading(true);
        const res = await fetch(`https://api.jikan.moe/v4/characters/${id}/full`);
        if (!res.ok) throw new Error('Failed to fetch character details');
        const data = await res.json();
        
        setCharacter(data.data);
        setAnimeography(data.data.anime?.slice(0, 10) || []);
        
        // Filter unique voice actors by language (we'll show up to 8 unique languages)
        const allVoices = data.data.voices || [];
        const uniqueVoices = [];
        const seenLanguages = new Set();
        
        allVoices.forEach(v => {
          if (!seenLanguages.has(v.language)) {
            seenLanguages.add(v.language);
            uniqueVoices.push(v);
          }
        });
        
        setVoices(uniqueVoices.slice(0, 8));

      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCharacterData();
  }, [id]);

  if (loading) {
    return (
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
        <div className="loader"></div>
        <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>{t('common', 'loading')}</p>
      </div>
    );
  }

  if (error || !character) {
    return (
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
        <h2 className="error-message">{t('common', 'error')} {error}</h2>
        <button className="btn btn-primary" onClick={() => navigate(-1)}>{t('common', 'back')}</button>
      </div>
    );
  }

  return (
    <div className="character-detail-page container">
      <button className="back-btn glass-panel" style={{ marginTop: '2rem' }} onClick={() => navigate(-1)}>
        <ArrowLeft size={20} />
        {t('common', 'back')}
      </button>

      <div className="character-header-card glass-panel">
        <div className="char-poster">
          <img src={character.images.jpg.image_url} alt={character.name} />
        </div>
        
        <div className="char-intro">
          <h1 className="char-title">{character.name}</h1>
          {character.name_kanji && <h2 className="char-kanji">{character.name_kanji}</h2>}
          {character.nicknames?.length > 0 && (
            <p className="char-nicknames">
              <strong>Nicknames: </strong> {character.nicknames.join(', ')}
            </p>
          )}

          <div className="char-stats">
            <span className="meta-pill favs">
              <Heart size={16} fill="#FFB020" color="#FFB020" />
              {character.favorites?.toLocaleString() || 0} {t('auth', 'favorites')}
            </span>
          </div>
          
          {character.about && (
            <div className="char-about-block">
               <h3>
                 Biografía / Sobre el personaje
                 {translating && (
                   <span className="translating-badge">
                     <Loader2 size={12} className="spin-icon" /> Traducción en proceso...
                   </span>
                 )}
               </h3>
               {/* Note: Character about text usually has line breaks. Let's make it look nice */}
               <div className="char-about-text">
                 {(translatedAbout || character.about).split('\\n').map((paragraph, idx) => (
                   <p key={idx}>{paragraph}</p>
                 ))}
               </div>
            </div>
          )}
        </div>
      </div>

      <div className="character-grid-sections">
        {/* Voices Section */}
        {voices.length > 0 && (
          <section className="detail-section">
            <h3 className="section-heading">Actores de Voz</h3>
            <div className="va-grid">
              {voices.map((v, idx) => (
                <div key={idx} className="va-card glass-panel">
                  <div className="va-img">
                    <img src={v.person.images.jpg.image_url} alt={v.person.name} />
                  </div>
                  <div className="va-info">
                    <h4>{v.person.name}</h4>
                    <p>{v.language}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Animeography Section */}
        {animeography.length > 0 && (
          <section className="detail-section">
            <h3 className="section-heading">Apariciones en Anime</h3>
            <div className="animeography-grid">
              {animeography.map((appearance, idx) => (
                <div key={idx} className="app-card glass-panel" onClick={() => navigate(`/anime/${appearance.anime.mal_id}`)} style={{cursor: 'pointer'}}>
                  <div className="app-img">
                    <img src={appearance.anime.images.jpg.image_url} alt={appearance.anime.title} />
                  </div>
                  <div className="app-info">
                    <h4>{appearance.anime.title}</h4>
                    <p>{appearance.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
