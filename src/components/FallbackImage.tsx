"use client";

import { ImgHTMLAttributes } from "react";

interface FallbackImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc: string;
}

export default function FallbackImage({
  fallbackSrc,
  onError,
  alt = "",
  ...props
}: FallbackImageProps) {
  return (
    <img
      {...props}
      alt={alt}
      onError={(e) => {
        if (e.currentTarget.src !== fallbackSrc) {
          e.currentTarget.src = fallbackSrc;
        }
        onError?.(e);
      }}
    />
  );
}
