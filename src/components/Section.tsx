import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  kicker: string;
  heading: ReactNode;
  className?: string;
  children: ReactNode;
}

/** Shared wrapper: anchor id, small label, big heading. */
export function Section({ id, kicker, heading, className = '', children }: SectionProps) {
  return (
    <section className={`section ${className}`.trim()} id={id}>
      <div className="wrap">
        <p className="kicker">{kicker}</p>
        <h2>{heading}</h2>
        {children}
      </div>
    </section>
  );
}
