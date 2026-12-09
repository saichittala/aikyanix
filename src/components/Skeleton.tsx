import { type CSSProperties, type ImgHTMLAttributes, useLayoutEffect, useRef, useState } from 'react';

interface SkeletonProps {
  className?: string;
  style?: CSSProperties;
  tone?: 'light' | 'dark';
  variant?: 'rect' | 'pill' | 'circle' | 'text';
}

export function Skeleton({
  className = '',
  style,
  tone = 'light',
  variant = 'rect',
}: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className={`ak-skeleton ak-skeleton--${tone} ak-skeleton--${variant} ${className}`.trim()}
      style={style}
    />
  );
}

interface SkeletonImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  tone?: 'light' | 'dark';
}

/**
 * Image component that displays a warm shimmer skeleton on its parent frame
 * until the image finishes loading (or immediately shows if already cached),
 * then fades in smoothly.
 */
export function SkeletonImage({
  className = '',
  tone = 'light',
  onLoad,
  onError,
  src,
  ...rest
}: SkeletonImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useLayoutEffect(() => {
    const img = imgRef.current;
    if (!img) return;

    const alreadyLoaded = img.complete && img.naturalWidth > 0;
    setLoaded(alreadyLoaded);

    const parent = img.parentElement;
    if (!parent) return;

    if (alreadyLoaded) {
      parent.removeAttribute('data-img-loading');
      parent.removeAttribute('data-img-tone');
    } else {
      parent.setAttribute('data-img-loading', 'true');
      parent.setAttribute('data-img-tone', tone);
    }

    return () => {
      parent.removeAttribute('data-img-loading');
      parent.removeAttribute('data-img-tone');
    };
  }, [src, tone]);

  return (
    <img
      ref={imgRef}
      src={src}
      {...rest}
      className={`${className} ak-img-fade ${loaded ? 'is-loaded' : 'is-loading'}`.trim()}
      onLoad={(e) => {
        setLoaded(true);
        e.currentTarget.parentElement?.removeAttribute('data-img-loading');
        e.currentTarget.parentElement?.removeAttribute('data-img-tone');
        onLoad?.(e);
      }}
      onError={(e) => {
        setLoaded(true);
        e.currentTarget.parentElement?.removeAttribute('data-img-loading');
        e.currentTarget.parentElement?.removeAttribute('data-img-tone');
        onError?.(e);
      }}
    />
  );
}

export function PageSkeleton() {
  return (
    <div className="ak-page-skeleton" aria-busy="true" aria-label="Loading page">
      <section className="hero-dark ak-hero-skeleton">
        <div className="container">
          <div className="ak-hero-skeleton-nav">
            <Skeleton tone="dark" variant="pill" style={{ width: 148, height: 32 }} />
            <div className="ak-hero-skeleton-links">
              <Skeleton tone="dark" variant="pill" style={{ width: 76, height: 18 }} />
              <Skeleton tone="dark" variant="pill" style={{ width: 88, height: 18 }} />
              <Skeleton tone="dark" variant="pill" style={{ width: 64, height: 18 }} />
            </div>
            <Skeleton tone="dark" variant="pill" style={{ width: 144, height: 40 }} />
          </div>

          <div className="ak-hero-skeleton-body">
            <div className="ak-hero-skeleton-copy">
              <Skeleton tone="dark" variant="pill" style={{ width: 160, height: 28 }} />
              <Skeleton tone="dark" variant="rect" style={{ width: '92%', height: 46 }} />
              <Skeleton tone="dark" variant="rect" style={{ width: '72%', height: 46 }} />
              <Skeleton tone="dark" variant="text" style={{ width: '86%', height: 18 }} />
              <Skeleton tone="dark" variant="text" style={{ width: '64%', height: 18 }} />
              <div className="ak-hero-skeleton-actions">
                <Skeleton tone="dark" variant="pill" style={{ width: 176, height: 46 }} />
                <Skeleton tone="dark" variant="pill" style={{ width: 148, height: 46 }} />
              </div>
            </div>
            <div className="ak-hero-skeleton-media">
              <Skeleton tone="dark" variant="rect" style={{ width: '100%', height: '100%' }} />
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="ak-section-skeleton-head">
            <Skeleton tone="light" variant="pill" style={{ width: 120, height: 22 }} />
            <Skeleton tone="light" variant="rect" style={{ width: '44%', height: 34 }} />
            <Skeleton tone="light" variant="text" style={{ width: '58%', height: 18 }} />
          </div>

          <div className="ak-cards-skeleton-grid">
            {[0, 1, 2].map((i) => (
              <div key={i} className="ak-card-skeleton">
                <Skeleton tone="light" variant="rect" style={{ width: 44, height: 44, borderRadius: 12 }} />
                <Skeleton tone="light" variant="rect" style={{ width: '70%', height: 22 }} />
                <Skeleton tone="light" variant="text" style={{ width: '100%', height: 14 }} />
                <Skeleton tone="light" variant="text" style={{ width: '88%', height: 14 }} />
                <Skeleton tone="light" variant="text" style={{ width: '62%', height: 14 }} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
