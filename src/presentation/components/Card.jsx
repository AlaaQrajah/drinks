import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import Image from './Image';
import { useFavorites } from '../../application/hooks/useFavorites';
import '../../styles/Card.css';

const Card = ({ item, type, onClick }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [imageLoaded, setImageLoaded] = useState(false);

  const favorited = type === 'drink' && isFavorite(item.id);

  const shortInstructions = item.instructions
    ? item.instructions.slice(0, 60) +
      (item.instructions.length > 60 ? '...' : '')
    : '';

  const badgeText = item.alcoholic || item.category || '';

  const handleCardClick = () => {
    if (type === 'drink' && item.id) {
      navigate(`/drink/${item.id}`);
    } else if (onClick) {
      onClick(item);
    }
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    toggleFavorite(item);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardClick();
    }
  };

  return (
    <div
      className="card card--bg"
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={item.name}
    >
      <Image
        src={item.thumbnail}
        alt={item.name}
        className={`card__image-bg ${type === 'ingredient' ? 'is-ingredient' : ''}`}
        onLoad={() => setImageLoaded(true)}
        lazy={false}
      />
      {!imageLoaded && <div className="card__shimmer" aria-hidden="true" />}

      <div className="card__top-bar">
        {badgeText ? (
          <span className="card__badge">{badgeText}</span>
        ) : (
          <span />
        )}
        {type === 'drink' && (
          <button
            type="button"
            className={`card__fav-btn ${favorited ? 'is-active' : ''}`.trim()}
            onClick={handleFavoriteClick}
            aria-label={
              favorited
                ? t('favorites.remove', 'Remove from favorites')
                : t('favorites.add', 'Add to favorites')
            }
            aria-pressed={favorited}
          >
            {favorited ? (
              <FaHeart aria-hidden="true" />
            ) : (
              <FaRegHeart aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      <div className="card__overlay">
        <h3 className="card__title">{item.name}</h3>
        {item.category && (
          <div className="card__meta">
            {t('Category')}: {item.category}
          </div>
        )}
        {item.alcoholic && (
          <div className="card__meta">
            {t('Alcoholic')}: {item.alcoholic}
          </div>
        )}
        {item.glass && (
          <div className="card__meta">
            {t('Glass')}: {item.glass}
          </div>
        )}
        {shortInstructions && (
          <div className="card__desc">{shortInstructions}</div>
        )}
      </div>
    </div>
  );
};

export default Card;
