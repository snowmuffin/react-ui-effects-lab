import { useRef, useCallback, useEffect, useState } from 'react';
import styles from './ParallaxHero.module.css';

export default function ParallaxHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rafId = useRef(0);
  const [offset, setOffset] = useState(0);

  const handleScroll = useCallback(() => {
    cancelAnimationFrame(rafId.current);
    rafId.current = requestAnimationFrame(() => {
      if (containerRef.current) {
        setOffset(containerRef.current.scrollTop);
      }
    });
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      el.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafId.current);
    };
  }, [handleScroll]);

  const bgSpeed = 0.2;
  const midSpeed = 0.5;
  const fgSpeed = 0.8;

  const contentSections = [
    {
      title: 'Layered Depth',
      text: 'Each visual layer moves at a different scroll speed, creating an illusion of depth. The background drifts slowly while the foreground rushes past.',
    },
    {
      title: 'requestAnimationFrame',
      text: 'Scroll events fire at high frequency. Wrapping updates in rAF ensures the browser only recalculates transforms once per frame, keeping animations smooth at 60fps.',
    },
    {
      title: 'CSS will-change',
      text: 'Applying will-change: transform on each layer hints the browser to promote it to its own compositor layer, eliminating paint overhead during scroll.',
    },
  ];

  return (
    <div className={styles.container} ref={containerRef}>
      <div className={styles.hero}>
        {/* Background: slow-moving stars / circles */}
        <div
          className={`${styles.layer} ${styles.bgLayer}`}
          style={{ transform: `translateY(${offset * bgSpeed}px)` }}
        >
          <div className={styles.star} style={{ top: '10%', left: '15%' }} />
          <div className={styles.star} style={{ top: '25%', left: '70%' }} />
          <div className={styles.star} style={{ top: '50%', left: '40%' }} />
          <div className={styles.star} style={{ top: '70%', left: '80%' }} />
          <div className={styles.star} style={{ top: '35%', left: '25%' }} />
          <div className={styles.starLg} style={{ top: '15%', left: '85%' }} />
          <div className={styles.starLg} style={{ top: '60%', left: '10%' }} />
        </div>

        {/* Midground: SVG mountains */}
        <div
          className={`${styles.layer} ${styles.midLayer}`}
          style={{ transform: `translateY(${offset * midSpeed}px)` }}
        >
          <svg
            className={styles.mountains}
            viewBox="0 0 1200 300"
            preserveAspectRatio="none"
          >
            <polygon
              points="0,300 200,80 400,220 600,50 800,200 1000,100 1200,300"
              fill="var(--bg-surface)"
              opacity="0.6"
            />
            <polygon
              points="0,300 150,150 350,250 550,120 750,240 950,160 1200,300"
              fill="var(--bg-secondary)"
              opacity="0.8"
            />
          </svg>
        </div>

        {/* Foreground: hero text */}
        <div
          className={`${styles.layer} ${styles.fgLayer}`}
          style={{ transform: `translateY(${offset * fgSpeed}px)` }}
        >
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Parallax Hero</h1>
            <p className={styles.heroSub}>
              Multi-layer parallax scrolling with rAF-throttled transforms
            </p>
            <span className={styles.scrollHint}>↓ Scroll to explore</span>
          </div>
        </div>
      </div>

      <div className={styles.info}>
        <h2 className={styles.infoTitle}>How It Works</h2>
        <p className={styles.infoDesc}>
          The hero uses a <code>scroll</code> event listener throttled with{' '}
          <code>requestAnimationFrame</code>. Three layers each receive a{' '}
          <code>translateY</code> value proportional to scroll offset multiplied
          by different speed factors (0.2×, 0.5×, 0.8×), producing the parallax
          depth effect.
        </p>
      </div>

      {contentSections.map((section, i) => (
        <section key={i} className={styles.contentSection}>
          <h2>{section.title}</h2>
          <p>{section.text}</p>
        </section>
      ))}
    </div>
  );
}
