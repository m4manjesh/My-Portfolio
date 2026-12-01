import { experience, jobs } from '../data/content';
import { CareerStrip } from './CareerStrip';
import { Section } from './Section';
import { Timeline } from './Timeline';

export function Experience() {
  return (
    <Section id="journey" kicker="Experience" heading={experience.heading} className="journey">
      <CareerStrip />
      <Timeline jobs={jobs} />
    </Section>
  );
}
