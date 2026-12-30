export default function ProductImage({ src, alt, className = "" }: { src: string | null | undefined; alt: string; className?: string }) {
  if (!src) return <div className={`bg-light-sage ${className}`} role={alt ? "img" : undefined} aria-label={alt || undefined} />;
  // The site is exported as plain files, so there is no image optimizer.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" className={`bg-light-cream object-cover ${className}`} />;
}
