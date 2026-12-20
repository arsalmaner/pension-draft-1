import { useState } from 'react';
import { Icon } from './Icon';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackIcon = 'home',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-warm-beige to-sage-tint flex flex-col items-center justify-center gap-gutter-sm p-gutter-lg text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Icon name={fallbackIcon} className="text-[40px] text-forest-green/60" />
        <span className="font-body text-body-sm text-muted-text max-w-[220px]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
