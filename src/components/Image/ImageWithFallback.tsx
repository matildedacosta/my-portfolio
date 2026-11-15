'use client';
import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';

// next/image (resized, WebP/AVIF, lazy-loaded) with a placeholder icon if the
// image fails to load. next/image re-fires onError after hydration for images
// that failed before React loaded, so no extra check is needed for that.
export function ImageWithFallback(props: ImageProps) {
  const [didError, setDidError] = useState(false);

  const { alt, style, className, fill, ...rest } = props;

  if (didError) {
    return (
      <div
        role="img"
        aria-label={alt ? `${alt} (image unavailable)` : 'Image unavailable'}
        className={`flex items-center justify-center bg-surface ${fill ? 'absolute inset-0' : ''} ${className ?? ''}`}
        style={style}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 88 88"
          xmlns="http://www.w3.org/2000/svg"
          stroke="currentColor"
          strokeLinejoin="round"
          fill="none"
          strokeWidth="3.7"
          className="text-secondary opacity-60"
          aria-hidden="true"
        >
          <rect x="16" y="16" width="56" height="56" rx="6" />
          <path d="m16 58 16-18 32 32" />
          <circle cx="53" cy="35" r="7" />
        </svg>
      </div>
    );
  }

  return (
    <Image
      alt={alt}
      className={className}
      style={style}
      fill={fill}
      {...rest}
      onError={() => setDidError(true)}
    />
  );
}
