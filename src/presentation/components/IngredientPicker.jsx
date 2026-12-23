import { useState, useMemo, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FaSeedling, FaSearch, FaCheck, FaTimes } from 'react-icons/fa';
import '../../styles/IngredientPicker.css';

const IngredientPicker = ({
  id = 'ingredients-picker',
  label,
  options = [],
  selected = [],
  onToggle,
  error,
  required = false,
}) => {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options.slice(0, 40);
    return options
      .filter((opt) => opt.label.toLowerCase().includes(q))
      .slice(0, 40);
  }, [options, query]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('click', handleOutside);
    return () => document.removeEventListener('click', handleOutside);
  }, []);

  return (
    <div
      className={`ingredient-picker ${error ? 'has-error' : ''}`.trim()}
      ref={containerRef}
    >
      {label && (
        <label htmlFor={id} className="form-input-label">
          {label}
          {required && <span className="required-mark">*</span>}
        </label>
      )}

      <div className="ingredient-picker__control">
        <span className="ingredient-picker__icon" aria-hidden="true">
          <FaSeedling />
        </span>
        <input
          id={id}
          type="text"
          className="ingredient-picker__input"
          placeholder={t(
            'form.searchIngredients',
            'Search & pick ingredients...'
          )}
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') setIsOpen(false);
          }}
          aria-expanded={isOpen}
          aria-invalid={Boolean(error)}
        />
        <FaSearch
          className="ingredient-picker__search-icon"
          aria-hidden="true"
        />
      </div>

      {isOpen && (
        <div
          className="ingredient-picker__dropdown"
          role="listbox"
          aria-multiselectable="true"
        >
          {filteredOptions.length > 0 ? (
            filteredOptions.map((opt) => {
              const active = selected.includes(opt.value);
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={active}
                  className={`ingredient-picker__option ${
                    active ? 'is-selected' : ''
                  }`.trim()}
                  onClick={() => onToggle(opt.value)}
                >
                  <span>{opt.label}</span>
                  {active && (
                    <FaCheck
                      className="ingredient-picker__check"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })
          ) : (
            <div className="ingredient-picker__empty">
              {t('cardlist.empty')}
            </div>
          )}
        </div>
      )}

      {selected.length > 0 && (
        <div className="selected-chips">
          {selected.map((ing) => (
            <button
              key={ing}
              type="button"
              className="selected-chip"
              onClick={() => onToggle(ing)}
              aria-label={`${t('form.removeIngredient', 'Remove')} ${ing}`}
            >
              <span>{ing}</span>
              <FaTimes aria-hidden="true" />
            </button>
          ))}
        </div>
      )}

      {error && (
        <div className="select-error-message" role="alert">
          {error}
        </div>
      )}
    </div>
  );
};

export default IngredientPicker;
