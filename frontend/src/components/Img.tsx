/* ===================================================
 * IMG — Responsive image
 * Uses the resized copies listed in data/imageSizes.json so the
 * browser downloads the size the screen needs, at full quality on
 * large and high-density displays. Images not in the list (e.g. new
 * ones) are served as-is.
 * =================================================== */

import type { ImgHTMLAttributes } from 'react';
import sizesManifest from '../data/imageSizes.json';

const manifest = sizesManifest as unknown as Record<string, [number, string][]>;

interface ImgProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'> {
  src: string;
  alt: string;
  /** Width the image is shown at, e.g. "(max-width: 760px) 100vw, 50vw" */
  sizes?: string;
  priority?: boolean;
}

export default function Img({ src, alt, sizes = '100vw', priority = false, ...rest }: ImgProps) {
  const variants = manifest[src];
  const srcSet = variants?.map(([w, path]) => `${encodeURI(path)} ${w}w`).join(', ');
  // Middle size as the fallback for browsers that ignore srcset
  const fallback = variants ? variants[Math.min(1, variants.length - 1)][1] : src;

  return (
    <img
      src={encodeURI(fallback)}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      {...rest}
    />
  );
}
