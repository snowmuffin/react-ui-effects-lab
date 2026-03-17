import { useRef, useEffect } from 'react';
import styles from './CursorTrail.module.css';

interface TrailPoint {
  x: number;
  y: number;
}

interface Sparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  hue: number;
}

const MAX_TRAIL = 30;
const TRAIL_COLORS = [
  'rgba(108, 99, 255, ',
  'rgba(255, 107, 107, ',
  'rgba(254, 202, 87, ',
  'rgba(72, 219, 251, ',
];

export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const trailRef = useRef<TrailPoint[]>([]);
  const sparklesRef = useRef<Sparkle[]>([]);
  const mouseRef = useRef<TrailPoint>({ x: -1000, y: -1000 });
  const animRef = useRef<number>(0);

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

    let lastSparkleTime = 0;

    const animate = (time: number) => {
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;
      const trail = trailRef.current;

      // Push current mouse position into trail
      if (mouse.x > -999) {
        trail.push({ x: mouse.x, y: mouse.y });
        if (trail.length > MAX_TRAIL) {
          trail.shift();
        }

        // Spawn sparkles periodically
        if (time - lastSparkleTime > 30) {
          lastSparkleTime = time;
          sparklesRef.current.push({
            x: mouse.x + (Math.random() - 0.5) * 10,
            y: mouse.y + (Math.random() - 0.5) * 10,
            vx: (Math.random() - 0.5) * 1.5,
            vy: -Math.random() * 2 - 0.5,
            radius: Math.random() * 3 + 1,
            opacity: 1,
            hue: Math.random() * 360,
          });
        }
      }

      // Draw trail with interpolated circles
      for (let i = 0; i < trail.length; i++) {
        const progress = i / trail.length;
        const radius = progress * 14 + 2;
        const opacity = progress * 0.6;

        const colorIdx = Math.floor((i / trail.length) * TRAIL_COLORS.length);
        const colorBase = TRAIL_COLORS[Math.min(colorIdx, TRAIL_COLORS.length - 1)];

        ctx.beginPath();
        ctx.arc(trail[i].x, trail[i].y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `${colorBase}${opacity})`;
        ctx.fill();
      }

      // Draw smooth connecting line through trail points
      if (trail.length > 2) {
        ctx.beginPath();
        ctx.moveTo(trail[0].x, trail[0].y);

        for (let i = 1; i < trail.length - 1; i++) {
          const cpx = (trail[i].x + trail[i + 1].x) / 2;
          const cpy = (trail[i].y + trail[i + 1].y) / 2;
          ctx.quadraticCurveTo(trail[i].x, trail[i].y, cpx, cpy);
        }

        const gradient = ctx.createLinearGradient(
          trail[0].x,
          trail[0].y,
          trail[trail.length - 1].x,
          trail[trail.length - 1].y
        );
        gradient.addColorStop(0, 'rgba(108, 99, 255, 0)');
        gradient.addColorStop(0.5, 'rgba(255, 107, 107, 0.3)');
        gradient.addColorStop(1, 'rgba(108, 99, 255, 0.5)');

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Update and draw sparkles
      const sparkles = sparklesRef.current;
      for (const s of sparkles) {
        s.x += s.vx;
        s.y += s.vy;
        s.opacity -= 0.02;
        s.radius *= 0.98;

        if (s.opacity <= 0) continue;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${s.hue}, 80%, 65%, ${s.opacity})`;
        ctx.fill();
      }

      sparklesRef.current = sparkles.filter((s) => s.opacity > 0);

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animRef.current);
      observer.disconnect();
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }
  };

  const handleMouseLeave = () => {
    mouseRef.current = { x: -1000, y: -1000 };
    trailRef.current = [];
  };

  return (
    <div className={styles.container}>
      <canvas
        ref={canvasRef}
        className={styles.canvas}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      />
      <div className={styles.overlay}>
        <h2 className={styles.title}>Cursor Trail</h2>
        <p className={styles.description}>
          마우스 커서를 따라다니는 트레일 효과입니다. 최근 좌표를 배열로 관리하고,
          각 포인트의 크기와 투명도를 점진적으로 변화시킵니다. 커서 주변에는
          반짝이는 파티클이 위로 떠오릅니다.
        </p>
      </div>
    </div>
  );
}
