import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import FilterBar from '../components/FilterBar';
import CardList from '../components/CardList';
import SkeletonCard from '../components/SkeletonCard';
import ErrorPage from '../components/ErrorPage';
import useDrinkOptions from '../../application/hooks/useDrinkOptions';
import { useFilteredRecipes } from '../../application/hooks/useFilteredDrinks';
import '../../styles/RecipesPage.css';

const RecipesPage = () => {
  const { t } = useTranslation();
  const [filterType, setFilterType] = useState('category');
  const [filterValue, setFilterValue] = useState('Cocktail');

  const { data: options, isLoading: loadingOptions } = useDrinkOptions();

  const filterOptions = useMemo(() => {
    switch (filterType) {
      case 'glass':
        return options.glasses;
      case 'ingredient':
        return options.ingredients;
      case 'alcohol':
        return options.alcoholics;
      case 'category':
      default:
        return options.categories;
    }
  }, [filterType, options]);

  const handleFilterTypeChange = (nextType) => {
    setFilterType(nextType);
    const nextMap = {
      category: options.categories,
      glass: options.glasses,
      ingredient: options.ingredients,
      alcohol: options.alcoholics,
    };
    const firstVal = nextMap[nextType]?.[0]?.value || '';
    setFilterValue(firstVal);
  };

  const {
    data: drinks = [],
    isLoading: loadingDrinks,
    isError,
  } = useFilteredRecipes(filterType, filterValue);

  if (isError) return <ErrorPage />;

  return (
    <div className="recipes-page">
      <h1 className="recipes-page__title">{t('footer.links.recipes')}</h1>
      <p className="recipes-page__description">
        {t('recipesPage.description')}
      </p>

      <FilterBar
        filterType={filterType}
        onFilterTypeChange={handleFilterTypeChange}
        filterValue={filterValue}
        onFilterValueChange={setFilterValue}
        filterOptions={filterOptions}
      />

      <div className="recipes-page__content">
        {loadingOptions || loadingDrinks ? (
          <SkeletonCard count={8} />
        ) : (
          <CardList items={drinks} type="drink" />
        )}
      </div>
    </div>
  );
};

export default RecipesPage;
