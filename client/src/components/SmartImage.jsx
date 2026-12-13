import { useState } from 'react';

export function SmartImage({ src, alt, className = '' }) {
  const [imgSrc, setImgSrc] = useState(src || '/images/fallback-farm.svg');

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => {
        if (imgSrc !== '/images/fallback-farm.svg') {
          setImgSrc('/images/fallback-farm.svg');
        }
      }}
    />
  );
}
