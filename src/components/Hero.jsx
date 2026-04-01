import { Play, Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './Hero.css';

export default function Hero({ featured }) {
  const { t } = useLanguage();

  if (!featured) return null;

  return (
    <div className="hero">
      <div className="hero-backdrop">
        <img 
          src={featured.images.jpg.large_image_url} 
          alt={featured.title} 
          className="hero-image"
        />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container hero-content">
        <div className="hero-text-container animate-fade-in">
          <div className="hero-badge">{t('home', 'heroBadge')}</div>
          <h1 className="hero-title">{featured.title}</h1>
          
          <div className="hero-meta">
            <span className="meta-item score">
              ★ {featured.score}
            </span>
            <span className="meta-item">
              {featured.year || '2024'}
            </span>
            <span className="meta-item">
              {featured.episodes ? `${featured.episodes} ${t('home', 'episodes')}` : t('home', 'ongoing')}
            </span>
            <span className="meta-item highlight">
              {featured.rating}
            </span>
          </div>

          <p className="hero-synopsis">
            {featured.synopsis?.slice(0, 200)}...
          </p>

          <div className="hero-actions">
            <button className="btn btn-primary">
              <Play size={20} fill="currentColor" />
              {t('home', 'watchTrailer')}
            </button>
            <button className="btn btn-secondary glass-panel">
              <Info size={20} />
              {t('home', 'details')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
