import { Link } from 'react-router-dom';
import { Star, PlayCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './AnimeCard.css';

export default function AnimeCard({ anime }) {
  const { t } = useLanguage();
  
  return (
    <Link to={`/anime/${anime.mal_id}`} className="anime-card group">
      <div className="card-image-wrapper">
        <img 
          src={anime.images.jpg.large_image_url} 
          alt={anime.title} 
          className="card-image"
          loading="lazy"
        />
        
        <div className="card-overlay">
          <button className="play-button">
            <PlayCircle size={48} />
          </button>
        </div>

        <div className="card-score">
          <Star size={14} fill="currentColor" />
          <span>{anime.score}</span>
        </div>
        
        <div className="card-episodes">
          {anime.episodes ? `${anime.episodes} ${t('home', 'episodes')}` : t('home', 'ongoing').toUpperCase()}
        </div>
      </div>

      <div className="card-content">
        <h3 className="card-title" title={anime.title}>
          {anime.title}
        </h3>
        <div className="card-meta">
          <span className="card-year">{anime.year || '2024'}</span>
          <span className="card-dot">•</span>
          <span className="card-type">{anime.type || 'TV'}</span>
        </div>
      </div>
    </Link>
  );
}
