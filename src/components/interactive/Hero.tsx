import { useEffect, useRef, useState } from 'react';

interface HeroProps {
  label?: string;
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
  scrollLabel?: string;
}

export default function Hero({
  label = 'Creative Technology · CDMX',
  title = 'We make spaces respond.',
  subtitle = 'Interactive installations, videomapping and museum experiences — from sensor to screen.',
  ctaText = 'Explore my work',
  ctaHref = '#capabilities',
  scrollLabel = 'Scroll',
}: HeroProps) {
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const opacity = Math.max(0, 1 - scrollY / 500);
  const translateY = scrollY * 0.3;

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated background gradient */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-bg via-bg to-bg-raised"
        style={{
          opacity: opacity,
          transform: `translateY(${translateY * 0.5}px)`,
        }}
      />

      {/* Subtle animated mesh */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
          style={{
            transform: `translate(${scrollY * 0.1}px, ${scrollY * 0.05}px)`,
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl"
          style={{
            transform: `translate(${-scrollY * 0.1}px, ${-scrollY * 0.05}px)`,
          }}
        />
      </div>

      {/* Content */}
      <div
        className="relative z-10 max-w-6xl mx-auto px-6 text-center"
        style={{
          opacity: opacity,
          transform: `translateY(${translateY}px)`,
        }}
      >
        {/* Label */}
        <div className="mb-8 animate-fade-in">
          <span className="font-mono text-label uppercase tracking-widest text-text-muted">
            {label}
          </span>
        </div>

        {/* Main headline */}
        <h1 className="font-display text-display-xl text-text mb-8 leading-tight">
          <span className="inline-block animate-fade-up">
            {title}
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className="font-sans text-ui-lg text-text-muted max-w-2xl mx-auto mb-12 animate-fade-up"
          style={{ animationDelay: '200ms' }}
        >
          {subtitle}
        </p>

        {/* CTA */}
        <div className="animate-fade-up" style={{ animationDelay: '300ms' }}>
          <a
            href={ctaHref}
            className="inline-flex items-center gap-3 font-mono text-ui-sm uppercase tracking-wider text-accent-ink hover:text-accent-hover transition-colors"
          >
            <span>{ctaText}</span>
            <svg
              className="w-4 h-4 animate-bounce"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-fade-in"
        style={{
          opacity: Math.max(0, 1 - scrollY / 200),
          animationDelay: '500ms',
        }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-ui-xs uppercase tracking-widest text-text-muted">
            {scrollLabel}
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-border to-transparent" />
        </div>
      </div>
    </section>
  );
}
