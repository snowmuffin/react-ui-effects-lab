import { useRef, useEffect, useCallback } from 'react';
import styles from './ConfettiExplosion.module.css';

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
  width: number;
  height: number;
  opacity: number;
  gravity: number;
}

const COLORS = [
  '#ff6b6b',
  '#feca57',
  '#48dbfb',
  '#ff9ff3',
  '#54a0ff',
  '#5f27cd',
  '#01a3a4',
  '#ff6348',
];

export default function ConfettiExplosion() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const piecesRef = useRef<ConfettiPiece[]>([]);
  const animRef = useRef<number>(0);
  const isRunningRef = useRef(false);

  const spawnConfetti = useCallback((cx: number, cy: number) => {
    const newPieces: ConfettiPiece[] = Array.from({ length: 80 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 3;
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.3,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        width: Math.random() * 8 + 4,
        height: Math.random() * 4 + 2,
        opacity: 1,
        gravity: 0.12 + Math.random() * 0.04,
      };
    });

    piecesRef.current = [...piecesRef.current, ...newPieces];
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas.parentElement!);

    const animate = () => {
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      const pieces = piecesRef.current;

      for (const p of pieces) {
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;

        // Air resistance
        p.vx *= 0.99;

        // Fade out over time
        p.opacity -= 0.005;

        if (p.opacity <= 0) continue;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
        ctx.restore();
      }

      // Remove dead pieces
      piecesRef.current = pieces.filter((p) => p.opacity > 0);

      if (piecesRef.current.length > 0 || isRunningRef.current) {
        animRef.current = requestAnimationFrame(animate);
      } else {
        isRunningRef.current = false;
      }
    };

    // Keep animation always running for responsiveness
    isRunningRef.current = true;
    animRef.current = requestAnimationFrame(animate);

    return () => {
      isRunningRef.current = false;
      cancelAnimationFrame(animRef.current);
      observer.disconnect();
    };
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spawnConfetti(x, y);
  };

  return (
    <div className={styles.container} onClick={handleClick}>
      <canvas ref={canvasRef} className={styles.canvas} />
      <div className={styles.overlay}>
        <h2 className={styles.title}>Confetti Explosion</h2>
        <p className={styles.description}>
          클릭한 위치에서 색종이 폭발이 발생합니다. Canvas 2D API로 중력, 회전, 페이드아웃을
          시뮬레이션합니다. 여러 번 클릭하면 각각 독립적인 폭발이 생성됩니다.
        </p>
      </div>
      <span className={styles.prompt}>Click anywhere!</span>
    </div>
  );
}
