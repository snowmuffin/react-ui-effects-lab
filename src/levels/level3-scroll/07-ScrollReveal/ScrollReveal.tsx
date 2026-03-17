import { useState, useCallback, useEffect, useRef } from 'react';
import styles from './ScrollReveal.module.css';

type InViewOptions = {
  threshold?: number;
  rootMargin?: string;
};

// Custom hook that observes an element's intersection with its scroll ancestor
function useInView(options: InViewOptions = {}) {
  const [isInView, setIsInView] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const ref = useCallback(
    (node: HTMLElement | null) => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }

      if (!node) return;

      observerRef.current = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observerRef.current?.disconnect();
          }
        },
        {
          threshold: options.threshold ?? 0.15,
          rootMargin: options.rootMargin ?? '0px',
        },
      );

      observerRef.current.observe(node);
    },
    [options.threshold, options.rootMargin],
  );

  useEffect(() => {
    return () => observerRef.current?.disconnect();
  }, []);

  return [ref, isInView] as const;
}

type AnimationType = 'fadeUp' | 'fadeLeft' | 'fadeRight' | 'scaleUp';

const demoItems: { animation: AnimationType; title: string; desc: string }[] = [
  {
    animation: 'fadeUp',
    title: 'Fade Up',
    desc: 'Element slides upward and fades in as it enters the viewport.',
  },
  {
    animation: 'fadeLeft',
    title: 'Fade from Left',
    desc: 'Element slides in from the left side with a smooth transition.',
  },
  {
    animation: 'fadeRight',
    title: 'Fade from Right',
    desc: 'Element slides in from the right side, mirroring the left animation.',
  },
  {
    animation: 'scaleUp',
    title: 'Scale Up',
    desc: 'Element grows from a smaller size to its full dimensions.',
  },
  {
    animation: 'fadeUp',
    title: 'Another Fade Up',
    desc: 'Scroll further to see this element reveal with the same upward motion.',
  },
  {
    animation: 'fadeLeft',
    title: 'Another Fade Left',
    desc: 'A second left-sliding element demonstrating repeated usage of the hook.',
  },
];

function RevealBox({
  animation,
  title,
  desc,
}: {
  animation: AnimationType;
  title: string;
  desc: string;
}) {
  const [ref, isInView] = useInView({ threshold: 0.15 });

  return (
    <div
      ref={ref}
      className={`${styles.revealItem} ${styles[animation]} ${isInView ? styles.visible : ''}`}
    >
      <div className={styles.box}>
        <h3>{title}</h3>
        <p>{desc}</p>
        <span className={styles.badge}>{animation}</span>
      </div>
    </div>
  );
}

export default function ScrollReveal() {
  return (
    <div className={styles.scrollArea}>
      <div className={styles.container}>
        <div className={styles.intro}>
          <h2 className={styles.title}>Scroll Reveal</h2>
          <p className={styles.description}>
            Using <code>IntersectionObserver</code> with configurable{' '}
            <code>threshold</code> to detect when elements enter the viewport.
            Each item uses a custom <code>useInView</code> hook that returns a
            callback ref and a boolean. CSS transitions handle the animation via{' '}
            <code>opacity</code>, <code>transform</code>, and{' '}
            <code>cubic-bezier</code> easing. Scroll down to see elements reveal.
          </p>
        </div>

        {demoItems.map((item, i) => (
          <RevealBox key={i} {...item} />
        ))}

        <div className={styles.spacer} />
      </div>
    </div>
  );
}
