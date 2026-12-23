import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import {
  FaFire,
  FaClock,
  FaLeaf,
  FaRandom,
  FaCocktail,
  FaCompass,
} from 'react-icons/fa';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import CardList from '../components/CardList';
import ErrorPage from '../components/ErrorPage';
import SkeletonCard from '../components/SkeletonCard';
import FormButton from '../components/FormButton';
import useIngredients from '../../application/hooks/useIngredients';
import useLatestDrinks from '../../application/hooks/useLatestDrinks';
import usePopularDrinks from '../../application/hooks/usePopularDrinks';
import { useAuth } from '../../application/hooks/useAuth';
import { getRandomItems } from '../../domain/utils/array';
import '../../styles/HomePage.css';

const QUICK_CATEGORIES = [
  {
    key: 'popular',
    path: '/category/popular',
    icon: <FaFire aria-hidden="true" />,
  },
  {
    key: 'latest',
    path: '/category/latest',
    icon: <FaClock aria-hidden="true" />,
  },
  {
    key: 'non-alcoholic',
    path: '/category/non-alcoholic',
    icon: <FaLeaf aria-hidden="true" />,
  },
  {
    key: 'random',
    path: '/category/random',
    icon: <FaRandom aria-hidden="true" />,
  },
];

const HomePage = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const {
    data: allIngredients = [],
    isLoading: loadingIngredients,
    isError: errorIngredients,
  } = useIngredients();

  const {
    data: latestDrinks = [],
    isLoading: loadingLatest,
    isError: errorLatest,
  } = useLatestDrinks();

  const {
    data: popularDrinks = [],
    isLoading: loadingPopular,
    isError: errorPopular,
  } = usePopularDrinks();

  const popularIngredients = useMemo(
    () => allIngredients.slice(0, 8),
    [allIngredients]
  );

  const randomIngredients = useMemo(
    () => getRandomItems(allIngredients, 8),
    [allIngredients]
  );

  const spotlightDrink = popularDrinks[0] || null;
  const isRtl = (i18n.resolvedLanguage || i18n.language || 'en').startsWith(
    'ar'
  );

  if (errorPopular) return <ErrorPage />;

  return (
    <div className="home">
      <section className="home__hero-grid">
        <div className="home__hero-content">
          <span className="home__eyebrow">
            <FaCocktail aria-hidden="true" />
            <span>{t('home.eyebrow', 'Curated Cocktail Bar')}</span>
          </span>
          <h1 className="home__title">{t('home.title')}</h1>
          <p className="home__description">{t('home.description')}</p>
          <div className="home__hero-actions">
            <FormButton
              type="button"
              text={t('home.exploreRecipes', 'Explore Recipes')}
              icon={<FaCompass />}
              onClick={() => navigate('/recipes')}
            />
            <FormButton
              type="button"
              variant="secondary"
              text={t('home.apply')}
              onClick={() => navigate('/application')}
            />
          </div>
        </div>

        <div className="home__hero-spotlight">
          {loadingPopular ? (
            <div className="spotlight-skeleton" aria-hidden="true" />
          ) : spotlightDrink ? (
            <div
              className="spotlight-card"
              onClick={() => navigate(`/drink/${spotlightDrink.id}`)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  navigate(`/drink/${spotlightDrink.id}`);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={spotlightDrink.name}
            >
              <img
                src={spotlightDrink.thumbnail}
                alt={spotlightDrink.name}
                className="spotlight-card__img"
              />
              <div className="spotlight-card__overlay">
                <span className="spotlight-card__tag">
                  {t('home.featuredPick', "Chef's Pick")}
                </span>
                <h2 className="spotlight-card__title">{spotlightDrink.name}</h2>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <nav
        className="home__categories-bar"
        aria-label={t('footer.categories.title')}
      >
        {QUICK_CATEGORIES.map(({ key, path, icon }) => (
          <Link key={key} to={path} className="home__category-pill">
            {icon}
            <span>{t(`footer.categories.${key}`)}</span>
          </Link>
        ))}
      </nav>

      <section className="home__section">
        <h2 className="home__section-title">{t('home.popularDrinks')}</h2>

        {!user ? (
          loadingPopular ? (
            <SkeletonCard count={4} />
          ) : (
            <Swiper
              key={isRtl ? 'rtl' : 'ltr'}
              dir={isRtl ? 'rtl' : 'ltr'}
              slidesPerView={1}
              spaceBetween={16}
              pagination={{ clickable: true }}
              navigation
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              breakpoints={{
                640: { slidesPerView: 2, spaceBetween: 20 },
                768: { slidesPerView: 3, spaceBetween: 24 },
                1024: { slidesPerView: 4, spaceBetween: 28 },
              }}
              modules={[Pagination, Navigation, Autoplay]}
              className="popular-drinks-swiper"
            >
              {popularDrinks.map((drink) => (
                <SwiperSlide key={drink.id}>
                  <CardList items={[drink]} type="drink" />
                </SwiperSlide>
              ))}
            </Swiper>
          )
        ) : loadingPopular ? (
          <SkeletonCard count={4} />
        ) : (
          <CardList items={popularDrinks} type="drink" />
        )}
      </section>

      {user && (
        <>
          <section className="home__section">
            <h2 className="home__section-title">
              {t('home.popularIngredients')}
            </h2>
            {loadingIngredients ? (
              <SkeletonCard count={4} />
            ) : errorIngredients ? (
              <ErrorPage />
            ) : (
              <CardList items={popularIngredients} type="ingredient" />
            )}
          </section>

          <section className="home__section">
            <h2 className="home__section-title">{t('home.latestDrinks')}</h2>
            {loadingLatest ? (
              <SkeletonCard count={4} />
            ) : errorLatest ? (
              <ErrorPage />
            ) : (
              <CardList items={latestDrinks} type="drink" />
            )}
          </section>

          <section className="home__section">
            <h2 className="home__section-title">
              {t('home.randomIngredients')}
            </h2>
            {loadingIngredients ? (
              <SkeletonCard count={4} />
            ) : errorIngredients ? (
              <ErrorPage />
            ) : (
              <CardList items={randomIngredients} type="ingredient" />
            )}
          </section>
        </>
      )}
    </div>
  );
};

export default HomePage;
