import { useEffect, useState, type RefObject } from 'react';

/**
 * Tracks how far the reader has scrolled through the timeline.
 * Returns the height of the drawn line in px, and which items have been reached.
 */
export function useTimelineProgress(listRef: RefObject<HTMLOListElement>, count: number) {
  const [drawn, setDrawn] = useState(0);
  const [passed, setPassed] = useState<boolean[]>(() => Array(count).fill(false));

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = list.getBoundingClientRect();
      const mark = window.innerHeight * 0.6;
      setDrawn(Math.max(0, Math.min(rect.height, mark - rect.top)));
      const nodes = list.querySelectorAll<HTMLElement>('.t-node');
      setPassed(Array.from(nodes, (n) => n.getBoundingClientRect().top < mark));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [listRef, count]);

  return { drawn, passed };
}
