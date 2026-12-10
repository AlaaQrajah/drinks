import '../../styles/SkeletonCard.css';

const SkeletonCard = ({ count = 4 }) => (
  <div className="skeleton-grid" aria-hidden="true">
    {Array.from({ length: count }, (_, idx) => (
      <div key={idx} className="skeleton-card">
        <div className="skeleton-card__shimmer" />
        <div className="skeleton-card__content">
          <div className="skeleton-card__badge" />
          <div className="skeleton-card__title" />
          <div className="skeleton-card__meta" />
        </div>
      </div>
    ))}
  </div>
);

export default SkeletonCard;
