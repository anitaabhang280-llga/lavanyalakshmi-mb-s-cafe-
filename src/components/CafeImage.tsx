import { useEffect, useState } from 'react';

interface CafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  loading?: 'eager' | 'lazy';
}

export function CafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackIcon = 'local_cafe',
  loading = 'lazy',
}: CafeImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-espresso via-walnut-brown to-espresso/90 text-on-espresso/85 p-6 text-center"
      >
        <span className="material-symbols-outlined text-4xl text-golden-amber" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="font-label text-label-sm max-w-[22ch] text-on-espresso/90">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
