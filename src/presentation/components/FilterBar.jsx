import { useTranslation } from 'react-i18next';
import '../../styles/FilterBar.css';

const FilterBar = ({
  filterType,
  onFilterTypeChange,
  filterValue,
  onFilterValueChange,
  filterOptions = [],
}) => {
  const { t } = useTranslation();

  return (
    <div className="filterbar">
      <div className="filterbar__field">
        <select
          className="filterbar__select"
          value={filterType}
          onChange={(e) => onFilterTypeChange(e.target.value)}
          aria-label={t('filter.category')}
        >
          <option value="category">{t('filter.category')}</option>
          <option value="glass">{t('filter.glass')}</option>
          <option value="ingredient">{t('filter.ingredient')}</option>
          <option value="alcohol">{t('filter.alcohol')}</option>
        </select>
      </div>

      <div className="filterbar__field">
        <select
          className="filterbar__select"
          value={filterValue}
          onChange={(e) => onFilterValueChange(e.target.value)}
          aria-label={t('filter.select')}
        >
          <option value="">{t('filter.select')}</option>
          {filterOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default FilterBar;
