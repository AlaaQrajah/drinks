import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';
import { BiSolidRightArrow } from 'react-icons/bi';
import Container from './Container';
import logo from '../../assets/logo.png';
import '../../styles/Footer.css';

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <Container>
        <div className="footer__content">
          <div className="footer__section">
            <h3 className="footer__title">
              <img
                width="32"
                height="32"
                src={logo}
                alt={t('footer.title')}
                className="footer__logo-img"
              />
              <Link to="/" className="footer__brand-link">
                {t('footer.title')}
              </Link>
            </h3>
            <p className="footer__description">{t('footer.subtitle')}</p>
          </div>

          <div className="footer__section">
            <h4 className="footer__subtitle">{t('footer.links.title')}</h4>
            <ul className="footer__links">
              <li>
                <BiSolidRightArrow
                  className="footer__arrow-icon"
                  aria-hidden="true"
                />
                <Link to="/">{t('footer.links.home')}</Link>
              </li>
              <li>
                <BiSolidRightArrow
                  className="footer__arrow-icon"
                  aria-hidden="true"
                />
                <Link to="/about">{t('footer.links.about')}</Link>
              </li>
              <li>
                <BiSolidRightArrow
                  className="footer__arrow-icon"
                  aria-hidden="true"
                />
                <Link to="/recipes">{t('footer.links.recipes')}</Link>
              </li>
              <li>
                <BiSolidRightArrow
                  className="footer__arrow-icon"
                  aria-hidden="true"
                />
                <Link to="/contact">{t('footer.links.contact')}</Link>
              </li>
            </ul>
          </div>

          <div className="footer__section">
            <h4 className="footer__subtitle">{t('footer.categories.title')}</h4>
            <ul className="footer__links">
              <li>
                <BiSolidRightArrow
                  className="footer__arrow-icon"
                  aria-hidden="true"
                />
                <Link to="/category/popular">
                  {t('footer.categories.popular')}
                </Link>
              </li>
              <li>
                <BiSolidRightArrow
                  className="footer__arrow-icon"
                  aria-hidden="true"
                />
                <Link to="/category/latest">
                  {t('footer.categories.latest')}
                </Link>
              </li>
              <li>
                <BiSolidRightArrow
                  className="footer__arrow-icon"
                  aria-hidden="true"
                />
                <Link to="/category/non-alcoholic">
                  {t('footer.categories.non-alcoholic')}
                </Link>
              </li>
              <li>
                <BiSolidRightArrow
                  className="footer__arrow-icon"
                  aria-hidden="true"
                />
                <Link to="/category/random">
                  {t('footer.categories.random')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer__section">
            <h4 className="footer__subtitle">{t('footer.social.title')}</h4>
            <div className="footer__social">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('footer.social.facebook')}
              >
                <FaFacebookF
                  className="footer__social-icon"
                  aria-hidden="true"
                />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('footer.social.twitter')}
              >
                <FaTwitter className="footer__social-icon" aria-hidden="true" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('footer.social.instagram')}
              >
                <FaInstagram
                  className="footer__social-icon"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <div className="footer__copyright">
            {t('footer.copyright', { year: currentYear })}
          </div>
          <div className="footer__legal">
            <Link to="/privacy">{t('footer.legal.privacy')}</Link>
            <Link to="/terms">{t('footer.legal.terms')}</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
