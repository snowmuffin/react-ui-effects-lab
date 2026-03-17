import { useState, useRef, useCallback } from 'react';
import styles from './AccordionMenu.module.css';

interface FaqItem {
  question: string;
  answer: string;
}

const faqData: FaqItem[] = [
  {
    question: 'What is the CSS max-height transition trick?',
    answer:
      'Since CSS cannot animate height: auto, we use max-height with a large enough value as a proxy. By measuring the actual scrollHeight of the content via a ref, we can set max-height precisely for a smooth expand/collapse transition without excess delay.',
  },
  {
    question: 'How does scrollHeight help with accordion animations?',
    answer:
      'scrollHeight returns the full content height even when overflow is hidden. We read it from a ref attached to the content wrapper, then set max-height to that value when open and 0 when closed. This gives a perfectly timed CSS transition.',
  },
  {
    question: 'What is the difference between single and multi open mode?',
    answer:
      'In single-open mode, expanding one section automatically collapses the others — only one panel is visible at a time. In multi-open mode, each section toggles independently, so multiple panels can be open simultaneously.',
  },
  {
    question: 'Can I animate the arrow indicator with CSS?',
    answer:
      'Yes! A simple rotate transform on the arrow icon smoothly animates between 0deg (closed) and 180deg (open). Combined with a CSS transition on the transform property, it provides clear visual feedback about the toggle state.',
  },
  {
    question: 'Are there accessibility considerations for accordions?',
    answer:
      'Absolutely. Each header should be a button for keyboard access, and aria-expanded should reflect the open state. The content panel can use aria-hidden or role="region" with an aria-labelledby pointing to its header for screen reader support.',
  },
];

interface AccordionItemProps {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}

function AccordionItem({ item, isOpen, onToggle }: AccordionItemProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <div className={styles.item}>
      <button className={styles.header} onClick={onToggle}>
        <span>{item.question}</span>
        <span className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ''}`}>
          ▾
        </span>
      </button>
      <div
        ref={contentRef}
        className={styles.content}
        style={{
          maxHeight: isOpen
            ? `${contentRef.current?.scrollHeight ?? 0}px`
            : '0px',
        }}
      >
        <div className={styles.contentInner}>{item.answer}</div>
      </div>
    </div>
  );
}

export default function AccordionMenu() {
  const [openIndices, setOpenIndices] = useState<Set<number>>(new Set([0]));
  const [singleMode, setSingleMode] = useState(true);

  const handleToggle = useCallback(
    (index: number) => {
      setOpenIndices((prev) => {
        const next = new Set(prev);
        if (next.has(index)) {
          next.delete(index);
        } else {
          if (singleMode) {
            next.clear();
          }
          next.add(index);
        }
        return next;
      });
    },
    [singleMode],
  );

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Accordion Menu</h1>
      <p className={styles.description}>
        Expandable FAQ sections using <code>max-height</code> transition
        driven by <code>scrollHeight</code> measurement via React refs.
        Toggle between single-open and multi-open modes.
      </p>

      <label className={styles.modeToggle}>
        <input
          type="checkbox"
          className={styles.modeCheckbox}
          checked={singleMode}
          onChange={() => setSingleMode(!singleMode)}
        />
        Single open mode
      </label>

      <div className={styles.accordion}>
        {faqData.map((item, index) => (
          <AccordionItem
            key={index}
            item={item}
            isOpen={openIndices.has(index)}
            onToggle={() => handleToggle(index)}
          />
        ))}
      </div>
    </div>
  );
}
