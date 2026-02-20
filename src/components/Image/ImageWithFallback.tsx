'use client';
import React, { useState, useRef, useEffect } from 'react';

export function ImageWithFallback(props: React.ImgHTMLAttributes<HTMLImageElement>) {
  const [didError, setDidError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // Catch the case where the image already errored before React hydrated and attached onError
    if (imgRef.current?.complete && imgRef.current.naturalWidth === 0) {
      setDidError(true);
    }
  }, []);

  const { src, alt, style, className, ...rest } = props;

  if (didError) {
    return (
      <div
        className={`flex items-center justify-center bg-surface ${className ?? ''}`}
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
          aria-label="Image unavailable"
        >
          <rect x="16" y="16" width="56" height="56" rx="6" />
          <path d="m16 58 16-18 32 32" />
          <circle cx="53" cy="35" r="7" />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      {...rest}
      ref={imgRef}
      onError={() => setDidError(true)}
    />
  );
}
