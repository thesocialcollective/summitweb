import { imageManifest } from '../../config/imageManifest';

const SIZED_DIR = '/media/img/sized';

/**
 * A site photo, served at a width close to the one it is displayed at.
 *
 * The source files are full-resolution (up to 1200x1800), but most places
 * render them far smaller — the gallery wheel at 220-280px, machine cards at
 * around 600px. This builds a srcset from the derivatives produced by
 * `npm run images` so the browser downloads a size that matches the slot and
 * the visitor's pixel density, and falls back to the original for anything
 * without derivatives.
 *
 * `sizes` describes how wide the image will be laid out — it must be given
 * whenever the image is not full-viewport-width, otherwise the browser assumes
 * 100vw and picks a file that is far too large.
 */
export default function Photo({ src, alt, sizes = '100vw', className, style, ...rest }) {
  const name = src.startsWith('/media/img/') && src.endsWith('.webp')
    ? src.slice('/media/img/'.length, -'.webp'.length)
    : null;
  const entry = name ? imageManifest[name] : undefined;

  // Unknown file (a logo, an external URL, a photo added without regenerating
  // the manifest) — render a plain img rather than guessing at a srcset.
  if (!entry || entry.sizes.length === 0) {
    return <img src={src} alt={alt} className={className} style={style} {...rest} />;
  }

  const srcSet = [
    ...entry.sizes.map((w) => `${SIZED_DIR}/${name}-${w}.webp ${w}w`),
    `${src} ${entry.w}w`,
  ].join(', ');

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={entry.w}
      height={entry.h}
      className={className}
      style={style}
      {...rest}
    />
  );
}
