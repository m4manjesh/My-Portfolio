import { useRef } from 'react';
import type { Job } from '../data/content';
import { useTimelineProgress } from '../hooks/useTimelineProgress';
import { formatMonth } from '../lib/dates';

function JobCard({ job }: { job: Job }) {
  return (
    <article className="t-card">
      <p className="t-when">
        <time dateTime={job.start}>{formatMonth(job.start)}</time> –{' '}
        {job.end ? <time dateTime={job.end}>{formatMonth(job.end)}</time> : 'Present'}
      </p>
      <h3>{job.title}</h3>
      <p className="t-org">
        {job.company} · {job.location}
      </p>
      <p className="t-sum">{job.summary}</p>
      <ul className="t-points">
        {job.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <p className="t-tags">
        {job.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </p>
    </article>
  );
}

/** Alternating timeline whose line draws as you scroll; each dot lights up as you reach it. */
export function Timeline({ jobs }: { jobs: Job[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const { drawn, passed } = useTimelineProgress(listRef, jobs.length);

  return (
    <ol className="timeline" ref={listRef}>
      {jobs.map((job, i) => (
        <li key={job.company + job.start} className={`t-item${passed[i] ? ' passed' : ''}`}>
          <div className="t-node" aria-hidden="true" />
          <JobCard job={job} />
        </li>
      ))}
      <li className="timeline-progress" aria-hidden="true" style={{ height: drawn }} />
    </ol>
  );
}
