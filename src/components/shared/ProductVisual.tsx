import React from 'react';
import { getArtworkUri } from '@/data/visuals';
import { cn } from '@/lib/utils';

export function ProductVisual({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const resolved = getArtworkUri(src);
  return (
    <img
      src={resolved}
      alt={alt}
      loading="lazy"
      className={cn('h-full w-full object-cover', className)}
    />
  );
}
