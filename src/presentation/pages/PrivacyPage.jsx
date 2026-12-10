import { useTranslation } from 'react-i18next';
import { FaShieldAlt, FaLock, FaUserShield } from 'react-icons/fa';
import '../../styles/PrivacyPage.css';

const PrivacyPage = () => {
  const { t } = useTranslation();

  return (
    <div className="privacy-page">
      <div className="privacy-page__container">
        <h1 className="privacy-page__title">{t('footer.legal.privacy')}</h1>

        <div className="privacy-page__content">
          <section className="privacy-page__section">
            <h2 className="privacy-page__section-title">
              <FaShieldAlt className="privacy-page__icon" aria-hidden="true" />
              <span>{t('privacyPage.collection.title')}</span>
            </h2>
            <p>{t('privacyPage.placeholder1')}</p>
          </section>

          <section className="privacy-page__section">
            <h2 className="privacy-page__section-title">
              <FaLock className="privacy-page__icon" aria-hidden="true" />
              <span>{t('privacyPage.security.title')}</span>
            </h2>
            <p>{t('privacyPage.placeholder2')}</p>
          </section>

          <section className="privacy-page__section">
            <h2 className="privacy-page__section-title">
              <FaUserShield className="privacy-page__icon" aria-hidden="true" />
              <span>{t('privacyPage.rights.title')}</span>
            </h2>
            <p>{t('privacyPage.placeholder3')}</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPage;
