import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaHome } from 'react-icons/fa';
import Image from './Image';
import illustration from '../../assets/404-illustration.jpg';
import '../../styles/ErrorPage.css';

const ErrorPage = () => {
  const { t } = useTranslation();

  return (
    <div className="errorpage-container">
      <div className="errorpage-content">
        <div className="errorpage-image-container">
          <Image
            src={illustration}
            alt={t('errorpage.subtitle')}
            className="errorpage-image"
            lazy={false}
          />
          <div className="errorpage-stars" aria-hidden="true">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className={`star star-${n}`} />
            ))}
          </div>
        </div>
        <div className="errorpage-text">
          <h1 className="errorpage-title">ERROR 404</h1>
          <h2 className="errorpage-subtitle">{t('errorpage.subtitle')}</h2>
          <p className="errorpage-description">{t('errorpage.description')}</p>
          <Link to="/" className="errorpage-button">
            <FaHome className="home-icon" aria-hidden="true" />
            <span>{t('errorpage.link')}</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
