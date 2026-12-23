import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import useDrinkDetails from '../../application/hooks/useDrinkDetails';
import useSimilarDrinks from '../../application/hooks/useSimilarDrinks';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorPage from '../components/ErrorPage';
import CardList from '../components/CardList';
import '../../styles/DrinkDetailsPage.css';

const DrinkDetailsPage = () => {
  const { id } = useParams();
  const { t } = useTranslation();

  const { data: drink, isLoading, isError } = useDrinkDetails(id);
  const { data: similarDrinks = [] } = useSimilarDrinks(drink?.category, id);

  if (isLoading) return <LoadingSpinner />;
  if (isError || !drink) return <ErrorPage />;

  return (
    <div className="drink-details">
      <div className="drink-details__card">
        <div className="drink-details__image-col">
          <img
            src={drink.thumbnail}
            alt={drink.name}
            className="drink-details__image"
          />
        </div>

        <div className="drink-details__info-col">
          <h1 className="drink-details__title">{drink.name}</h1>

          <div className="drink-details__meta">
            {drink.category && (
              <span>
                {t('Category')}: {drink.category}
              </span>
            )}
            {drink.alcoholic && (
              <span>
                {t('Alcoholic')}: {drink.alcoholic}
              </span>
            )}
            {drink.glass && (
              <span>
                {t('Glass')}: {drink.glass}
              </span>
            )}
          </div>

          <h2 className="drink-details__subtitle">{t('Ingredients')}</h2>
          <ul className="drink-details__ingredients">
            {drink.ingredients.map((item, idx) => (
              <li key={`${item.name}-${idx}`}>
                {item.measure ? `${item.measure} ` : ''}
                {item.name}
              </li>
            ))}
          </ul>

          {drink.instructions && (
            <>
              <h2 className="drink-details__subtitle">{t('Instructions')}</h2>
              <p className="drink-details__instructions">
                {drink.instructions}
              </p>
            </>
          )}
        </div>
      </div>

      {similarDrinks.length > 0 && (
        <div className="drink-details__similar">
          <h2 className="drink-details__subtitle">{t('Similar Drinks')}</h2>
          <CardList items={similarDrinks} type="drink" />
        </div>
      )}
    </div>
  );
};

export default DrinkDetailsPage;
