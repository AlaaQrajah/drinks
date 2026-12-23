import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  FaSearch,
  FaBars,
  FaTimes,
  FaUser,
  FaSignOutAlt,
  FaHeart,
} from 'react-icons/fa';
import Image from './Image';
import FormButton from './FormButton';
import FormInput from './FormInput';
import LoadingSpinner from './LoadingSpinner';
import logo from '../../assets/logo.png';
import { useAuth } from '../../application/hooks/useAuth';
import { useFavorites } from '../../application/hooks/useFavorites';
import useSearchDrinks from '../../application/hooks/useSearchDrinks';
import '../../styles/Navbar.css';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const { favorites } = useFavorites();
  const searchRef = useRef(null);

  const [menuOpenPath, setMenuOpenPath] = useState(null);
  const isMenuOpen = menuOpenPath === location.pathname;
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const currentLang = i18n.resolvedLanguage || i18n.language || 'en';
  const { data: searchResults = [], isFetching: isSearching } =
    useSearchDrinks(searchQuery);

  const toggleLanguage = () => {
    const newLang = currentLang.startsWith('ar') ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setShowResults(true);
    setActiveIndex(-1);
  };

  const handleDrinkClick = (drink) => {
    setSearchQuery('');
    setShowResults(false);
    setActiveIndex(-1);
    setMenuOpenPath(null);
    navigate(`/drink/${drink.id}`);
  };

  const handleSearchKeyDown = (e) => {
    if (!showResults || searchResults.length === 0) {
      if (e.key === 'Escape') setShowResults(false);
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) =>
        prev < searchResults.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        prev > 0 ? prev - 1 : searchResults.length - 1
      );
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault();
      handleDrinkClick(searchResults[activeIndex]);
    } else if (e.key === 'Escape') {
      setShowResults(false);
      setActiveIndex(-1);
    }
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowResults(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleAuthClick = () => {
    if (user) {
      logout();
      navigate('/');
    } else {
      navigate('/login');
    }
  };

  const displayUser = user?.name || user?.emailOrPhone || '';

  return (
    <header className="header">
      <nav className="navbar" aria-label="Main navigation">
        <div className="navbar__logo">
          <Link to="/" className="navbar__logo-link">
            <Image
              src={logo}
              alt={t('navbar.logo')}
              className="navbar__logo-image"
              lazy={false}
            />
            <span className="navbar__logo-text">{t('navbar.logo')}</span>
          </Link>
        </div>

        <button
          type="button"
          className="navbar__hamburger"
          onClick={() =>
            setMenuOpenPath((prev) =>
              prev === location.pathname ? null : location.pathname
            )
          }
          aria-expanded={isMenuOpen}
          aria-label={t('navbar.toggleMenu', 'Toggle navigation menu')}
        >
          {isMenuOpen ? (
            <FaTimes className="hamburger-icon" aria-hidden="true" />
          ) : (
            <FaBars className="hamburger-icon" aria-hidden="true" />
          )}
        </button>

        <div className={`navbar__content ${isMenuOpen ? 'open' : ''}`}>
          <div className="navbar__actions">
            <FormButton
              type="button"
              onClick={() => navigate('/')}
              text={t('navbar.home')}
              variant={location.pathname === '/' ? 'primary' : 'outline'}
              size="small"
              className={`navbar__home-btn ${
                location.pathname === '/' ? 'active' : ''
              }`.trim()}
            />
            <FormButton
              type="button"
              onClick={() => navigate('/recipes')}
              text={t('footer.links.recipes')}
              variant={location.pathname === '/recipes' ? 'primary' : 'outline'}
              size="small"
              className="navbar__nav-btn"
            />
            <Link
              to="/favorites"
              className={`navbar__fav-link ${
                location.pathname === '/favorites' ? 'is-active' : ''
              }`.trim()}
              aria-label={t('favorites.title', 'Favorites')}
            >
              <FaHeart aria-hidden="true" />
              <span>{t('favorites.title', 'Favorites')}</span>
              {favorites.length > 0 && (
                <span className="navbar__fav-count">{favorites.length}</span>
              )}
            </Link>
            <FormButton
              type="button"
              onClick={toggleLanguage}
              text={currentLang.startsWith('ar') ? 'English' : 'العربية'}
              variant="secondary"
              size="small"
              className="navbar__lang-btn"
            />
            {user && displayUser && (
              <span className="navbar__user-pill" title={displayUser}>
                <FaUser aria-hidden="true" />
                <span>{displayUser}</span>
              </span>
            )}
            <FormButton
              type="button"
              onClick={handleAuthClick}
              text={user ? t('navbar.logout') : t('navbar.login')}
              icon={user ? <FaSignOutAlt /> : <FaUser />}
              size="small"
              className="navbar__auth-btn"
            />
          </div>

          <div
            className="navbar__search"
            ref={searchRef}
            onKeyDown={handleSearchKeyDown}
          >
            <FormInput
              id="navbar-search-input"
              placeholder={t('navbar.search')}
              type="search"
              className="navbar__search-input"
              value={searchQuery}
              onChange={handleSearchChange}
              onFocus={() => setShowResults(true)}
              icon={FaSearch}
              ariaLabel={t('navbar.search')}
            />
            {isSearching && (
              <div className="search-loading">
                <LoadingSpinner size="small" />
              </div>
            )}
            {showResults && searchQuery.trim() && (
              <div className="search-results" role="listbox">
                {searchResults.length > 0
                  ? searchResults.map((drink, idx) => (
                      <button
                        type="button"
                        key={drink.id}
                        className={`search-result-item ${
                          idx === activeIndex ? 'is-active' : ''
                        }`.trim()}
                        onClick={() => handleDrinkClick(drink)}
                        role="option"
                        aria-selected={idx === activeIndex}
                      >
                        <img
                          src={drink.thumbnail}
                          alt={drink.name}
                          className="search-result-image"
                        />
                        <div className="search-result-meta">
                          <span className="search-result-name">
                            {drink.name}
                          </span>
                          {(drink.category || drink.alcoholic) && (
                            <span className="search-result-sub">
                              {[drink.category, drink.alcoholic]
                                .filter(Boolean)
                                .join(' • ')}
                            </span>
                          )}
                        </div>
                      </button>
                    ))
                  : !isSearching && (
                      <div className="search-empty">{t('cardlist.empty')}</div>
                    )}
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
