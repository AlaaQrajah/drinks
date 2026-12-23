import { useTranslation } from 'react-i18next';
import { FaCheckCircle, FaInfoCircle } from 'react-icons/fa';
import Background from '../components/Background';
import '../../styles/TermsPage.css';

const TermsPage = () => {
  const { t } = useTranslation();

  return (
    <div className="terms-page">
      <div className="terms-page__background">
        <Background background="terms-page__bg" shape="terms-page__shape" />
      </div>

      <div className="terms-page__container">
        <h1 className="terms-page__title">{t('footer.legal.terms')}</h1>

        <div className="terms-page__content">
          <section className="terms-page__section">
            <h2 className="terms-page__section-title">
              <FaInfoCircle className="terms-page__icon" aria-hidden="true" />
              <span>{t('termsPage.introduction.title')}</span>
            </h2>
            <p className="terms-page__text">
              {t('termsPage.introduction.content')}
            </p>
          </section>

          <section className="terms-page__section">
            <h2 className="terms-page__section-title">
              <FaCheckCircle className="terms-page__icon" aria-hidden="true" />
              <span>{t('termsPage.usage.title')}</span>
            </h2>
            <p className="terms-page__text">{t('termsPage.usage.content')}</p>
            <ul className="terms-page__list">
              <li>{t('termsPage.usage.item1')}</li>
              <li>{t('termsPage.usage.item2')}</li>
              <li>{t('termsPage.usage.item3')}</li>
            </ul>
          </section>

          <section className="terms-page__section">
            <h2 className="terms-page__section-title">
              <FaInfoCircle className="terms-page__icon" aria-hidden="true" />
              <span>{t('termsPage.account.title')}</span>
            </h2>
            <p className="terms-page__text">{t('termsPage.account.content')}</p>
          </section>

          <section className="terms-page__section">
            <h2 className="terms-page__section-title">
              <FaCheckCircle className="terms-page__icon" aria-hidden="true" />
              <span>{t('termsPage.content.title')}</span>
            </h2>
            <p className="terms-page__text">{t('termsPage.content.content')}</p>
          </section>

          <section className="terms-page__section">
            <h2 className="terms-page__section-title">
              <FaInfoCircle className="terms-page__icon" aria-hidden="true" />
              <span>{t('termsPage.changes.title')}</span>
            </h2>
            <p className="terms-page__text">{t('termsPage.changes.content')}</p>
          </section>
        </div>

        <div className="terms-page__footer">
          <p className="terms-page__footer-text">
            {t('termsPage.lastUpdated')}: {t('termsPage.date')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;
