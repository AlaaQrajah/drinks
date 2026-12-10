import { useTranslation } from 'react-i18next';
import Card from './Card';
import '../../styles/CardList.css';

const CardList = ({ items, type, onCardClick }) => {
  const { t } = useTranslation();
  const safeItems = Array.isArray(items) ? items : [];

  if (safeItems.length === 0) {
    return <div className="cardlist__empty">{t('cardlist.empty')}</div>;
  }

  return (
    <div className="cardlist">
      {safeItems.map((item) => (
        <Card
          key={item.id}
          item={item}
          type={type}
          onClick={onCardClick ? () => onCardClick(item) : undefined}
        />
      ))}
    </div>
  );
};

export default CardList;
