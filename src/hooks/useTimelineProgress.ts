import { useEffect, useState, type RefObject } from 'react';

export function useTimelineProgress(listRef: RefObject<HTMLOListElement>, count: number) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      // A chapter reached via its anchor must also count as visible beneath the sticky index.
      const anchorInset = Number.parseFloat(getComputedStyle(list).scrollMarginTop);
      const mark = Math.max(anchorInset + 1, window.innerHeight * 0.45);
      let current = 0;
      for (let i = 1; i < list.children.length; i += 1) {
        if (list.children[i].getBoundingClientRect().top > mark) break;
        current = i;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    const observer = new ResizeObserver(schedule);
    observer.observe(list);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [listRef, count]);

  return active;
}
