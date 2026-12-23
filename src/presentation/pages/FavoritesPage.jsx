import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { FaHeart, FaTrash, FaCompass } from 'react-icons/fa';
import { useFavorites } from '../../application/hooks/useFavorites';
import CardList from '../components/CardList';
import FormButton from '../components/FormButton';
import '../../styles/FavoritesPage.css';

const FavoritesPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { favorites, clearFavorites } = useFavorites();

  return (
    <div className="favorites-page">
      <div className="favorites-page__header">
        <div>
          <h1 className="favorites-page__title">
            <FaHeart className="favorites-page__icon" aria-hidden="true" />
            <span>{t('favorites.title', 'Favorites')}</span>
          </h1>
          <p className="favorites-page__subtitle">
            {t(
              'favorites.subtitle',
              'Your saved cocktail recipes in one place.'
            )}
          </p>
        </div>

        {favorites.length > 0 && (
          <FormButton
            type="button"
            variant="outline"
            size="small"
            icon={<FaTrash />}
            text={t('favorites.clearAll', 'Clear All')}
            onClick={clearFavorites}
          />
        )}
      </div>

      {favorites.length > 0 ? (
        <CardList items={favorites} type="drink" />
      ) : (
        <div className="favorites-page__empty">
          <p>{t('favorites.empty', 'You have no saved favorites yet.')}</p>
          <FormButton
            type="button"
            icon={<FaCompass />}
            text={t('home.exploreRecipes', 'Explore Recipes')}
            onClick={() => navigate('/recipes')}
          />
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;
