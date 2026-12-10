import '../../styles/FormInput.css';

const FormInput = ({
  id,
  value,
  type = 'text',
  placeholder,
  className = '',
  onChange,
  icon: Icon,
  name,
  label,
  error,
  disabled = false,
  required = false,
  onBlur,
  onFocus,
  autoComplete,
  maxLength,
  min,
  max,
  ariaLabel,
}) => {
  const inputId = id || name;

  return (
    <div className={`form-input-wrapper ${error ? 'has-error' : ''}`.trim()}>
      {label && (
        <label htmlFor={inputId} className="form-input-label">
          {label}
          {required && <span className="required-mark">*</span>}
        </label>
      )}
      <div className="input-container">
        {Icon && (
          <span className="input-icon-slot" aria-hidden="true">
            <Icon className="input-icon" />
          </span>
        )}
        <input
          id={inputId}
          type={type}
          name={name}
          placeholder={placeholder}
          className={`form-input ${className} ${Icon ? 'with-icon' : ''} ${
            error ? 'input-error' : ''
          }`.trim()}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          onBlur={onBlur}
          onFocus={onFocus}
          autoComplete={autoComplete}
          maxLength={maxLength}
          min={min}
          max={max}
          aria-label={ariaLabel || label || placeholder}
          aria-invalid={Boolean(error)}
        />
      </div>
      {error && (
        <div className="input-error-message" role="alert">
          {error}
        </div>
      )}
    </div>
  );
};

export default FormInput;
