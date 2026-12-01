import { caseStudies, type CaseStudy } from '../data/content';
import { Section } from './Section';

function CaseCard({ meta, title, body, result }: CaseStudy) {
  return (
    <article className="case">
      <p className="case-meta">{meta}</p>
      <h3>{title}</h3>
      <p>{body}</p>
      <p className="case-result">
        <b>Result:</b> {result}
      </p>
    </article>
  );
}

export function SelectedWork() {
  return (
    <Section id="work" kicker="Selected work" heading="Problems I have solved" className="work">
      <div className="work-grid">
        {caseStudies.map((c) => (
          <CaseCard key={c.title} {...c} />
        ))}
      </div>
    </Section>
  );
}
