import { useRef, useState, useCallback } from 'react';
import styles from './MagneticButton.module.css';

type MagneticProps = {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  threshold?: number;
};

function Magnetic({
  children,
  className = '',
  strength = 0.35,
  threshold = 120,
}: MagneticProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const el = wrapRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < threshold) {
        setTransform({ x: dx * strength, y: dy * strength });
        setHovering(true);
      } else {
        setTransform({ x: 0, y: 0 });
        setHovering(false);
      }
    },
    [strength, threshold],
  );

  const handleMouseLeave = useCallback(() => {
    setTransform({ x: 0, y: 0 });
    setHovering(false);
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`${styles.magneticWrap} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={styles.magneticInner}
        style={{
          transform: `translate(${transform.x}px, ${transform.y}px)`,
          transition: hovering ? 'transform 0.15s ease-out' : 'transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)',
        }}
      >
        {children}
      </div>
    </div>
  );
}

export default function MagneticButton() {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Magnetic Button</h2>
      <p className={styles.description}>
        Each button tracks <code>mousemove</code> on its wrapper and calculates
        the distance from the element center to the cursor. When within a
        threshold radius, <code>transform: translate(dx, dy)</code> pulls the
        button toward the mouse proportionally. On <code>mouseleave</code>, it
        springs back with a smooth cubic-bezier transition.
      </p>

      <div className={styles.demoArea}>
        <Magnetic>
          <button className={`${styles.magneticBtn} ${styles.primary}`}>
            Hover me
          </button>
        </Magnetic>

        <Magnetic strength={0.4}>
          <button className={`${styles.magneticBtn} ${styles.outline}`}>
            Outline
          </button>
        </Magnetic>

        <Magnetic strength={0.5}>
          <button className={`${styles.magneticBtn} ${styles.ghost}`}>
            Ghost
          </button>
        </Magnetic>

        <Magnetic strength={0.5} threshold={80}>
          <button className={styles.iconBtn}>🧲</button>
        </Magnetic>

        <Magnetic strength={0.5} threshold={80}>
          <button className={styles.iconBtn}>🎯</button>
        </Magnetic>

        <Magnetic strength={0.5} threshold={80}>
          <button className={styles.iconBtn}>⚡</button>
        </Magnetic>
      </div>

      <div className={styles.note}>
        <strong>Tip:</strong> Move your cursor slowly toward a button to see the
        magnetic pull effect. The icons use a tighter threshold and stronger
        attraction.
      </div>
    </div>
  );
}
