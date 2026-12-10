import '../../styles/FormButton.css';

const FormButton = ({
  type = 'submit',
  text,
  onClick,
  variant = 'primary',
  size = 'medium',
  icon,
  disabled = false,
  className = '',
  ariaLabel,
}) => (
  <button
    type={type}
    className={`btn ${variant} ${size} ${className}`.trim()}
    onClick={onClick}
    disabled={disabled}
    aria-label={ariaLabel || text}
  >
    {icon && <span className="btn-icon">{icon}</span>}
    {text && <span className="btn-txt">{text}</span>}
  </button>
);

export default FormButton;
