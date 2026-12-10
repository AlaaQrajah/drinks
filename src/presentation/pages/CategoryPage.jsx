import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import useCategoryDrinks from '../../application/hooks/useCategoryDrinks';
import CardList from '../components/CardList';
import SkeletonCard from '../components/SkeletonCard';
import ErrorPage from '../components/ErrorPage';
import '../../styles/CategoryPage.css';

const CategoryPage = ({ type }) => {
  const { categoryName } = useParams();
  const { t } = useTranslation();
  const activeCategory = categoryName || type;

  const {
    data: drinks = [],
    isLoading,
    isError,
  } = useCategoryDrinks(activeCategory);

  if (isError) {
    return <ErrorPage />;
  }

  const knownTranslationKey = `footer.categories.${activeCategory}`;
  const translated = t(knownTranslationKey, { defaultValue: '' });
  const displayCategoryName =
    translated ||
    (activeCategory ? activeCategory.replace(/[_-]+/g, ' ') : t('Category'));

  return (
    <div className="category-page">
      <h1 className="category-page__title">
        {displayCategoryName} {!translated && t('Drinks')}
      </h1>

      {isLoading ? (
        <SkeletonCard count={8} />
      ) : drinks.length > 0 ? (
        <CardList items={drinks} type="drink" />
      ) : (
        <div className="category-page__empty">{t('cardlist.empty')}</div>
      )}
    </div>
  );
};

export default CategoryPage;
