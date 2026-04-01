import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './CharacterRankCard.css';

export default function CharacterRankCard({ character, rank }) {
  const { t } = useLanguage();

  return (
    <Link to={`/character/${character.mal_id}`} className="character-rank-card glass-panel">
      <div className="rank-badge">#{rank}</div>
      <div className="character-img-wrapper">
        <img src={character.images.jpg.image_url} alt={character.name} loading="lazy" />
      </div>
      <div className="character-info">
        <h3 className="character-name">{character.name}</h3>
        {character.name_kanji && <p className="character-kanji">{character.name_kanji}</p>}
      </div>
      <div className="character-stats">
        <Heart size={16} fill="#FFB020" color="#FFB020" />
        <span>{character.favorites?.toLocaleString() || 0}</span>
      </div>
    </Link>
  );
}
