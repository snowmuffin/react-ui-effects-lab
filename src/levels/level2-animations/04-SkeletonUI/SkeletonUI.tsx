import { useState } from 'react';
import styles from './SkeletonUI.module.css';

function SkeletonCard() {
  return (
    <div className={styles.card}>
      <div className={styles.skeletonHeader}>
        <div className={`${styles.skeleton} ${styles.skeletonCircle}`} />
        <div className={styles.skeletonHeaderLines}>
          <div className={`${styles.skeleton} ${styles.skeletonLine} ${styles.skeletonLineMedium}`} />
          <div className={`${styles.skeleton} ${styles.skeletonLine} ${styles.skeletonLineShort}`} />
        </div>
      </div>
      <div className={styles.skeletonBody}>
        <div className={`${styles.skeleton} ${styles.skeletonLine}`} style={{ width: '100%' }} />
        <div className={`${styles.skeleton} ${styles.skeletonLine}`} style={{ width: '90%' }} />
        <div className={`${styles.skeleton} ${styles.skeletonLine} ${styles.skeletonLineShort}`} />
      </div>
    </div>
  );
}

function SkeletonImageCard() {
  return (
    <div className={styles.card}>
      <div className={`${styles.skeleton} ${styles.skeletonImage}`} style={{ marginBottom: 16 }} />
      <div className={styles.skeletonBody}>
        <div className={`${styles.skeleton} ${styles.skeletonLine} ${styles.skeletonLineMedium}`} />
        <div className={`${styles.skeleton} ${styles.skeletonLine}`} style={{ width: '100%' }} />
        <div className={`${styles.skeleton} ${styles.skeletonLine} ${styles.skeletonLineShort}`} />
      </div>
    </div>
  );
}

function LoadedCard({ name, handle, text, emoji }: {
  name: string;
  handle: string;
  text: string;
  emoji: string;
}) {
  return (
    <div className={styles.card}>
      <div className={styles.loadedContent}>
        <div className={styles.loadedHeader}>
          <div className={styles.loadedAvatar}>{emoji}</div>
          <div>
            <div className={styles.loadedName}>{name}</div>
            <div className={styles.loadedHandle}>{handle}</div>
          </div>
        </div>
        <p className={styles.loadedText}>{text}</p>
      </div>
    </div>
  );
}

function LoadedImageCard({ title, text }: { title: string; text: string }) {
  return (
    <div className={styles.card}>
      <div className={styles.loadedContent}>
        <div className={styles.loadedImage}>{title}</div>
        <div style={{ marginTop: 16 }}>
          <div className={styles.loadedName}>{title}</div>
          <p className={styles.loadedText} style={{ marginTop: 8, marginBottom: 0 }}>{text}</p>
        </div>
      </div>
    </div>
  );
}

export default function SkeletonUI() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Skeleton UI</h1>
      <p className={styles.description}>
        Skeleton loading placeholders that mimic content layout before data arrives.
        Uses <code>linear-gradient</code> with animated{' '}
        <code>background-position</code> for the shimmer sweep effect, sized via{' '}
        <code>background-size</code>.
      </p>

      <button
        className={styles.toggleBtn}
        onClick={() => setLoaded(!loaded)}
      >
        {loaded ? '↻ Show Skeleton' : '✓ Show Content'}
      </button>

      <div className={styles.grid}>
        {loaded ? (
          <>
            <LoadedCard
              emoji="🧑‍💻"
              name="Alex Morgan"
              handle="@alexdev"
              text="Just shipped a new feature using skeleton UI placeholders. The loading experience feels so much smoother now!"
            />
            <LoadedImageCard
              title="Featured Project"
              text="A beautiful gradient showcase demonstrating how loaded content replaces skeleton placeholders."
            />
            <LoadedCard
              emoji="🎨"
              name="Sam Rivera"
              handle="@samdesign"
              text="Skeleton screens reduce perceived wait time by giving users a preview of the content structure."
            />
          </>
        ) : (
          <>
            <SkeletonCard />
            <SkeletonImageCard />
            <SkeletonCard />
          </>
        )}
      </div>
    </div>
  );
}
