import { useState, useRef, type MouseEvent } from 'react';
import styles from './RippleButton.module.css';

interface Ripple {
  x: number;
  y: number;
  id: number;
}

interface RippleBtnProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'ghost';
}

let rippleCounter = 0;

function RippleBtn({ children, variant = 'primary' }: RippleBtnProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = ++rippleCounter;

    setRipples((prev) => [...prev, { x, y, id }]);

    // Remove ripple after animation completes
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);
  };

  const diameter = btnRef.current
    ? Math.max(btnRef.current.offsetWidth, btnRef.current.offsetHeight)
    : 100;

  return (
    <button
      ref={btnRef}
      className={`${styles.btn} ${styles[variant]}`}
      onClick={handleClick}
    >
      {children}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className={styles.ripple}
          style={{
            left: ripple.x - diameter / 2,
            top: ripple.y - diameter / 2,
            width: diameter,
            height: diameter,
          }}
        />
      ))}
    </button>
  );
}

export default function RippleButton() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Ripple Button</h1>
      <p className={styles.description}>
        Material Design-inspired ripple effect. On click, the handler captures
        coordinates relative to the button via <code>getBoundingClientRect</code>,
        spawns a <code>span</code> at that position, and uses <code>scale</code>{' '}
        transform with <code>opacity</code> transition to expand and fade out.
      </p>

      <div className={styles.buttons}>
        <RippleBtn variant="primary">Primary Button</RippleBtn>
        <RippleBtn variant="outline">Outline Button</RippleBtn>
        <RippleBtn variant="ghost">Ghost Button</RippleBtn>
        <RippleBtn variant="primary">Click Me</RippleBtn>
        <RippleBtn variant="outline">Submit</RippleBtn>
      </div>
    </div>
  );
}
