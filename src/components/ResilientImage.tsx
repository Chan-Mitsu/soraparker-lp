import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel = '画像を準備中',
  loading = 'lazy',
  decoding = 'async',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#16161B] via-[#0E0E12] to-[#08080A] text-[#B5B0A5] ${className}`}
      >
        <ImageOff className="h-6 w-6 opacity-60" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-xs tracking-wider">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
