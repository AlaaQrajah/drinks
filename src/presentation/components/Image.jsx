import { useState } from 'react';

const Image = ({
  src,
  alt,
  className = '',
  onLoad,
  style = {},
  fallbackSrc,
  lazy = true,
  onClick,
}) => {
  const [hasError, setHasError] = useState(false);

  const handleLoad = (e) => {
    if (onLoad) onLoad(e);
  };

  const handleError = () => {
    setHasError(true);
  };

  return (
    <img
      src={hasError && fallbackSrc ? fallbackSrc : src}
      alt={alt || 'Image'}
      className={className}
      onLoad={handleLoad}
      onError={handleError}
      style={{
        transition: 'opacity 0.25s ease',
        ...style,
      }}
      loading={lazy ? 'lazy' : 'eager'}
      onClick={onClick}
    />
  );
};

export default Image;
