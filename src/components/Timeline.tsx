import { useRef, type ReactNode } from 'react';
import { experience, type Job } from '../data/content';
import { useTimelineProgress } from '../hooks/useTimelineProgress';
import { formatMonth } from '../lib/dates';

const jobIcons: Record<Job['icon'], ReactNode> = {
  'steering-wheel': (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="2" />
      <path d="M3 11l7 1m4 0 7-1M12 14v7" />
    </>
  ),
  smartphone: (
    <>
      <rect x="7" y="3" width="10" height="18" rx="2" />
      <path d="M11 18h2" />
    </>
  ),
  'code-window': (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 8h18M10 11l-3 3 3 3m4-6 3 3-3 3" />
    </>
  ),
};

function JobIcon({ icon }: { icon: Job['icon'] }) {
  return (
    <span className="t-icon-badge" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {jobIcons[icon]}
      </svg>
    </span>
  );
}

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

export function Timeline({ jobs }: { jobs: Job[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const active = useTimelineProgress(listRef, jobs.length);
  const chapters = jobs.map((job) => ({
    job,
    id: `role-${job.start}`,
  }));

  return (
    <div className="timeline">
      <nav className="t-index" aria-label={experience.indexLabel}>
        <p className="t-index-title">{experience.indexLabel}</p>
        <p className="t-scroll-hint">{experience.scrollHint}</p>
        <ol>
          {chapters.map(({ job, id }, i) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={i === active ? 'step' : undefined}>
                <JobIcon icon={job.icon} />
                <span className="t-index-company">{job.company}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <ol className="t-chapters" ref={listRef}>
        {chapters.map(({ job, id }, i) => (
          <li key={id} id={id} tabIndex={-1} className={`t-item${i === active ? ' is-current' : ''}`}>
            <JobCard job={job} />
          </li>
        ))}
      </ol>
    </div>
  );
}
