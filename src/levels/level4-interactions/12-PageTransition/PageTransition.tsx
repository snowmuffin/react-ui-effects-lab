import { useState, useCallback } from 'react';
import styles from './PageTransition.module.css';

type TransitionType = 'slide' | 'fade' | 'clipCircle' | 'clipWipe';

const PAGES = [
  { label: 'Home', color: '#6c63ff', icon: '🏠', text: 'Welcome to the home page. This is where everything starts.' },
  { label: 'About', color: '#10b981', icon: '📖', text: 'Learn about the project. Built with React and CSS animations.' },
  { label: 'Work', color: '#f59e0b', icon: '💼', text: 'Portfolio showcase. Each transition tells a different story.' },
  { label: 'Contact', color: '#ef4444', icon: '✉️', text: 'Get in touch. Animations make every interaction memorable.' },
];

const TRANSITIONS: { type: TransitionType; label: string }[] = [
  { type: 'slide', label: 'Slide' },
  { type: 'fade', label: 'Fade' },
  { type: 'clipCircle', label: 'Clip Circle' },
  { type: 'clipWipe', label: 'Clip Wipe' },
];

// Map transition type + direction to CSS class
function getAnimClass(type: TransitionType, entering: boolean): string {
  const map: Record<string, string> = {
    slide: entering ? styles.slideIn : styles.slideOut,
    fade: entering ? styles.fadeIn : styles.fadeOut,
    clipCircle: entering ? styles.clipCircleIn : styles.clipCircleOut,
    clipWipe: entering ? styles.clipWipeIn : styles.clipWipeOut,
  };
  return map[type] ?? '';
}

export default function PageTransition() {
  const [currentPage, setCurrentPage] = useState(0);
  const [prevPage, setPrevPage] = useState<number | null>(null);
  const [transition, setTransition] = useState<TransitionType>('slide');
  const [animating, setAnimating] = useState(false);

  const goToPage = useCallback(
    (index: number) => {
      if (index === currentPage || animating) return;
      setPrevPage(currentPage);
      setCurrentPage(index);
      setAnimating(true);
    },
    [currentPage, animating],
  );

  const handleAnimationEnd = useCallback(() => {
    setAnimating(false);
    setPrevPage(null);
  }, []);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Page Transition</h2>
      <p className={styles.description}>
        Multiple transition styles powered by CSS <code>@keyframes</code> and{' '}
        <code>clip-path</code> animations. The <code>onAnimationEnd</code>{' '}
        callback cleans up the old page once the entrance completes. Transition
        types include slide, fade, clip-circle (expanding circle reveal), and
        clip-wipe (directional sweep).
      </p>

      {/* Transition type selector */}
      <div className={styles.transitionPicker}>
        {TRANSITIONS.map((t) => (
          <button
            key={t.type}
            className={`${styles.transPickerBtn} ${transition === t.type ? styles.transPickerActive : ''}`}
            onClick={() => setTransition(t.type)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Page tabs */}
      <div className={styles.tabs}>
        {PAGES.map((page, i) => (
          <button
            key={i}
            className={`${styles.tab} ${currentPage === i ? styles.tabActive : ''}`}
            onClick={() => goToPage(i)}
          >
            {page.label}
          </button>
        ))}
      </div>

      {/* Stage */}
      <div className={styles.stage}>
        {/* Outgoing page */}
        {prevPage !== null && (
          <div
            className={`${styles.page} ${getAnimClass(transition, false)}`}
            style={{ background: `${PAGES[prevPage].color}22` }}
          >
            <div className={styles.pageContent}>
              <span className={styles.pageIcon}>{PAGES[prevPage].icon}</span>
              <h3>{PAGES[prevPage].label}</h3>
              <p>{PAGES[prevPage].text}</p>
            </div>
          </div>
        )}

        {/* Incoming page */}
        <div
          className={`${styles.page} ${animating ? getAnimClass(transition, true) : ''}`}
          style={{ background: `${PAGES[currentPage].color}22` }}
          onAnimationEnd={handleAnimationEnd}
        >
          <div className={styles.pageContent}>
            <span className={styles.pageIcon}>{PAGES[currentPage].icon}</span>
            <h3>{PAGES[currentPage].label}</h3>
            <p>{PAGES[currentPage].text}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
