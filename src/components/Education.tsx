import { education } from '../data/content';
import { Section } from './Section';

export function Education() {
  return (
    <Section id="education" kicker="Education & learning" heading="Always learning" className="education">
      <div className="edu-grid">
        {education.map((q) => (
          <article key={q.title} className={`edu${q.current ? ' edu-now' : ''}`}>
            <p className="edu-year">{q.when}</p>
            <h3>{q.title}</h3>
            <p>{q.detail}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
