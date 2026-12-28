import { experience, jobs } from '../data/content';
import { Section } from './Section';
import { Timeline } from './Timeline';

export function Experience() {
  return (
    <Section id="journey" kicker="Experience" heading={experience.heading} className="journey">
      <Timeline jobs={jobs} />
    </Section>
  );
}
