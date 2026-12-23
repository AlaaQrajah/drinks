import '../../styles/FormSelect.css';

const FormSelect = ({
  id,
  name,
  options = [],
  className = '',
  value,
  onChange,
  placeholder,
  disabled = false,
  required = false,
  multiple = false,
  size,
  error,
  label,
  icon: Icon,
  ariaLabel,
}) => {
  const selectId = id || name;

  return (
    <div className={`form-select-wrapper ${error ? 'has-error' : ''}`.trim()}>
      {label && (
        <label htmlFor={selectId} className="form-input-label">
          {label}
          {required && <span className="required-mark">*</span>}
        </label>
      )}

      <div
        className={`select-container ${multiple ? 'is-multiple' : ''}`.trim()}
      >
        {Icon && (
          <span className="select-icon-slot" aria-hidden="true">
            <Icon className="select-icon" />
          </span>
        )}
        <select
          id={selectId}
          name={name}
          multiple={multiple}
          size={size}
          className={`form-select ${className} ${Icon ? 'with-icon' : ''} ${
            multiple ? 'is-multiple' : ''
          } ${error ? 'select-error' : ''}`.trim()}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          aria-label={ariaLabel || label || placeholder || name}
          aria-invalid={Boolean(error)}
        >
          {placeholder && !multiple && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <div className="select-error-message" role="alert">
          {error}
        </div>
      )}
    </div>
  );
};

export default FormSelect;
