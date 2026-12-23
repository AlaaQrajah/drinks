import '../../styles/LoadingSpinner.css';

const LoadingSpinner = ({
  size = 'medium',
  fullScreen = false,
  text = '',
  overlay = false,
  color,
}) => (
  <div
    className={`loading-spinner ${fullScreen ? 'fullscreen' : ''} ${
      overlay ? 'with-overlay' : ''
    }`.trim()}
    role="status"
    aria-live="polite"
  >
    <div className={`spinner-container ${size}`}>
      <div
        className="loading-spinner__circle"
        style={
          color
            ? { borderTopColor: color, borderBottomColor: color }
            : undefined
        }
      />
      {text && <p className="loading-spinner__text">{text}</p>}
    </div>
  </div>
);

export default LoadingSpinner;
