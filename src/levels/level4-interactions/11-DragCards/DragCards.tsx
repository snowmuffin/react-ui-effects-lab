import { useState, useCallback, useRef } from 'react';
import styles from './DragCards.module.css';

type CardData = {
  id: number;
  emoji: string;
  label: string;
  color: string;
  x: number;
  y: number;
};

const INITIAL_CARDS: CardData[] = [
  { id: 1, emoji: '🎨', label: 'Design', color: '#6c63ff', x: 30, y: 30 },
  { id: 2, emoji: '⚡', label: 'Speed', color: '#f59e0b', x: 220, y: 50 },
  { id: 3, emoji: '🧩', label: 'Puzzle', color: '#10b981', x: 420, y: 30 },
  { id: 4, emoji: '🔥', label: 'Fire', color: '#ef4444', x: 80, y: 250 },
  { id: 5, emoji: '💎', label: 'Premium', color: '#8b5cf6', x: 300, y: 220 },
  { id: 6, emoji: '🌊', label: 'Flow', color: '#06b6d4', x: 520, y: 260 },
];

export default function DragCards() {
  const [cards, setCards] = useState<CardData[]>(INITIAL_CARDS);
  const [draggingId, setDraggingId] = useState<number | null>(null);
  const offsetRef = useRef({ x: 0, y: 0 });
  const boardRef = useRef<HTMLDivElement>(null);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent, id: number) => {
      e.preventDefault();
      (e.target as HTMLElement).setPointerCapture(e.pointerId);

      const card = cards.find((c) => c.id === id);
      if (!card || !boardRef.current) return;

      const boardRect = boardRef.current.getBoundingClientRect();
      offsetRef.current = {
        x: e.clientX - boardRect.left - card.x,
        y: e.clientY - boardRect.top - card.y,
      };
      setDraggingId(id);
    },
    [cards],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (draggingId === null || !boardRef.current) return;

      const boardRect = boardRef.current.getBoundingClientRect();
      const newX = e.clientX - boardRect.left - offsetRef.current.x;
      const newY = e.clientY - boardRect.top - offsetRef.current.y;

      setCards((prev) =>
        prev.map((c) =>
          c.id === draggingId ? { ...c, x: newX, y: newY } : c,
        ),
      );
    },
    [draggingId],
  );

  const handlePointerUp = useCallback(() => {
    setDraggingId(null);
  }, []);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Drag Cards</h2>
      <p className={styles.description}>
        Each card tracks <code>pointerdown</code> to capture the offset, then{' '}
        <code>pointermove</code> updates the position via{' '}
        <code>transform: translate()</code>. The <code>pointerup</code> event
        releases the card. Using <code>setPointerCapture</code> ensures smooth
        tracking even when the cursor moves fast. Cards elevate their shadow
        while being dragged with <code>will-change: transform</code>.
      </p>

      <div
        ref={boardRef}
        className={styles.board}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        {cards.map((card) => (
          <div
            key={card.id}
            className={`${styles.card} ${draggingId === card.id ? styles.dragging : ''}`}
            style={{
              transform: `translate(${card.x}px, ${card.y}px)`,
              borderTop: `3px solid ${card.color}`,
            }}
            onPointerDown={(e) => handlePointerDown(e, card.id)}
          >
            <span className={styles.cardEmoji}>{card.emoji}</span>
            <span className={styles.cardLabel}>{card.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
