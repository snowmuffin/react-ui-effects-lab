import { useState, useCallback, type MouseEvent } from 'react';
import styles from './HoverCard.module.css';

interface TiltState {
  rotateX: number;
  rotateY: number;
  scale: number;
  glareX: number;
  glareY: number;
  glareOpacity: number;
}

const defaultTilt: TiltState = {
  rotateX: 0,
  rotateY: 0,
  scale: 1,
  glareX: 50,
  glareY: 50,
  glareOpacity: 0,
};

interface TiltCardProps {
  icon: string;
  title: string;
  description: string;
}

function TiltCard({ icon, title, description }: TiltCardProps) {
  const [tilt, setTilt] = useState<TiltState>(defaultTilt);

  const handleMouseMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -15;
    const rotateY = ((x - centerX) / centerX) * 15;
    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;

    setTilt({
      rotateX,
      rotateY,
      scale: 1.05,
      glareX,
      glareY,
      glareOpacity: 0.15,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt(defaultTilt);
  }, []);

  return (
    <div
      className={styles.card}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(600px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale3d(${tilt.scale}, ${tilt.scale}, ${tilt.scale})`,
      }}
    >
      <div
        className={styles.glare}
        style={{
          background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.25), transparent 60%)`,
          opacity: tilt.glareOpacity,
        }}
      />
      <div className={styles.cardContent}>
        <div className={styles.cardIcon}>{icon}</div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

const demoCards = [
  {
    icon: '🎨',
    title: 'Creative Design',
    description: 'Hover to see the 3D perspective tilt effect with dynamic glare overlay.',
  },
  {
    icon: '⚡',
    title: 'Smooth Motion',
    description: 'CSS transitions create buttery-smooth animations on mouse interaction.',
  },
  {
    icon: '🔮',
    title: 'Depth & Light',
    description: 'Radial gradient glare simulates light reflection on a tilted surface.',
  },
];

export default function HoverCard() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>3D Hover Card</h1>
      <p className={styles.description}>
        Interactive cards that tilt toward the cursor using <code>perspective</code>,{' '}
        <code>rotateX</code> / <code>rotateY</code>, and <code>scale3d</code> transforms.
        A radial-gradient glare overlay follows the mouse position to simulate light reflection.
      </p>
      <div className={styles.cards}>
        {demoCards.map((card) => (
          <TiltCard
            key={card.title}
            icon={card.icon}
            title={card.title}
            description={card.description}
          />
        ))}
      </div>
    </div>
  );
}
