import type { CSSProperties } from 'react';
import { experience, jobs } from '../data/content';
import { monthsBetween } from '../lib/dates';

type Block = { key: string; label: string; months: number; gap?: boolean };

/** Proportional bar of every job, oldest on the left, with gaps between jobs shown as space. */
export function CareerStrip() {
  const ordered = [...jobs].reverse();
  const blocks: Block[] = [];
  ordered.forEach((job, i) => {
    const prev = ordered[i - 1];
    if (prev?.end) {
      const gap = monthsBetween(prev.end, job.start);
      if (gap > 2) blocks.push({ key: `gap-${i}`, label: '', months: gap, gap: true });
    }
    blocks.push({ key: job.company, label: job.stripLabel, months: monthsBetween(job.start, job.end) });
  });

  return (
    <>
      <div className="strip" aria-hidden="true">
        {blocks.map((b) => (
          <span key={b.key} className={b.gap ? 'gap' : undefined} style={{ '--yrs': b.months / 12 } as CSSProperties}>
            {b.label}
          </span>
        ))}
      </div>
      <div className="strip-scale" aria-hidden="true">
        <span>{experience.stripStart}</span>
        <span>{experience.stripEnd}</span>
      </div>
    </>
  );
}
