import { useTranslation } from 'react-i18next';
import {
  FaInfoCircle,
  FaCocktail,
  FaGlobeAmericas,
  FaShieldAlt,
} from 'react-icons/fa';
import '../../styles/AboutPage.css';

const AboutPage = () => {
  const { t } = useTranslation();

  return (
    <div className="about-page">
      <div className="about-page__hero">
        <h1 className="about-page__title">
          <FaInfoCircle className="about-page__title-icon" aria-hidden="true" />
          <span>{t('footer.links.about')}</span>
        </h1>
        <p className="about-page__description">{t('aboutPage.description')}</p>
      </div>

      <div className="about-page__grid">
        <article className="about-page__card">
          <FaCocktail className="about-page__card-icon" aria-hidden="true" />
          <h2>{t('home.features.discover.title')}</h2>
          <p>{t('home.features.discover.description')}</p>
        </article>

        <article className="about-page__card">
          <FaGlobeAmericas
            className="about-page__card-icon"
            aria-hidden="true"
          />
          <h2>{t('home.features.explore.title')}</h2>
          <p>{t('home.features.explore.description')}</p>
        </article>

        <article className="about-page__card">
          <FaShieldAlt className="about-page__card-icon" aria-hidden="true" />
          <h2>{t('home.features.share.title')}</h2>
          <p>{t('home.features.share.description')}</p>
        </article>
      </div>
    </div>
  );
};

export default AboutPage;
