import styles from './LoadingSpinner.module.css';

export default function LoadingSpinner() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Loading Spinners</h1>
      <p className={styles.description}>
        CSS-only loading indicators built with <code>@keyframes</code> and the{' '}
        <code>animation</code> shorthand. Each variant uses different techniques:
        border manipulation, scale transforms, opacity pulsing, and staggered delays.
      </p>

      <div className={styles.grid}>
        {/* Border Spinner */}
        <div className={styles.showcase}>
          <div className={styles.borderSpinner} />
          <span className={styles.showcaseLabel}>Border Spinner</span>
        </div>

        {/* Dots Spinner */}
        <div className={styles.showcase}>
          <div className={styles.dots}>
            <div className={styles.dot} />
            <div className={styles.dot} />
            <div className={styles.dot} />
          </div>
          <span className={styles.showcaseLabel}>Dots Spinner</span>
        </div>

        {/* Pulse Spinner */}
        <div className={styles.showcase}>
          <div className={styles.pulse} />
          <span className={styles.showcaseLabel}>Pulse Spinner</span>
        </div>

        {/* Bars Spinner */}
        <div className={styles.showcase}>
          <div className={styles.bars}>
            <div className={styles.bar} />
            <div className={styles.bar} />
            <div className={styles.bar} />
            <div className={styles.bar} />
            <div className={styles.bar} />
          </div>
          <span className={styles.showcaseLabel}>Bar Spinner</span>
        </div>
      </div>
    </div>
  );
}
