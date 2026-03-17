import { useState } from 'react';
import styles from './ToggleSwitch.module.css';

export default function ToggleSwitch() {
  const [smallOn, setSmallOn] = useState(false);
  const [mediumOn, setMediumOn] = useState(true);
  const [largeOn, setLargeOn] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Toggle Switch</h1>
      <p className={styles.description}>
        iOS-style toggle switches built with a hidden <code>checkbox</code> input
        and the <code>::before</code> pseudo-element as the knob. Checked state
        shifts the knob with <code>translateX</code> and changes the track color
        via <code>transition</code>.
      </p>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Size Variants</h2>
        <div className={styles.row}>
          <div className={styles.toggleGroup}>
            <input
              type="checkbox"
              className={`${styles.toggle} ${styles.toggleSmall}`}
              checked={smallOn}
              onChange={() => setSmallOn(!smallOn)}
            />
            <span className={styles.toggleLabel}>
              Small — {smallOn ? 'On' : 'Off'}
            </span>
          </div>

          <div className={styles.toggleGroup}>
            <input
              type="checkbox"
              className={styles.toggle}
              checked={mediumOn}
              onChange={() => setMediumOn(!mediumOn)}
            />
            <span className={styles.toggleLabel}>
              Medium — {mediumOn ? 'On' : 'Off'}
            </span>
          </div>

          <div className={styles.toggleGroup}>
            <input
              type="checkbox"
              className={`${styles.toggle} ${styles.toggleLarge}`}
              checked={largeOn}
              onChange={() => setLargeOn(!largeOn)}
            />
            <span className={styles.toggleLabel}>
              Large — {largeOn ? 'On' : 'Off'}
            </span>
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Dark Mode Toggle</h2>
        <div className={styles.demoArea}>
          <div className={styles.toggleGroup}>
            <input
              type="checkbox"
              className={styles.toggle}
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
            <span className={styles.toggleLabel}>
              {darkMode ? '🌙 Dark' : '☀️ Light'}
            </span>
          </div>

          <div
            className={`${styles.previewCard} ${!darkMode ? styles.light : ''}`}
          >
            <div className={styles.previewCardTitle}>Preview Card</div>
            <p className={styles.previewCardText}>
              This card responds to the dark mode toggle above. The background,
              text color, and border smoothly transition between themes using
              CSS transitions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
