import { availability, profile, stats } from '../data/content';
import { Portrait } from './Portrait';

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-text">
          <h1 className="hero-name">
            <span className="hi">Hi, I'm</span>
            <span className="name">{profile.fullName}</span>
          </h1>
          <p className="hero-role">{profile.role}</p>
          {availability.showHeroBadge && (
            <p className="eyebrow">
              <span className={`dot${availability.openToWork ? '' : ' is-busy'}`} aria-hidden="true" />
              {availability.openToWork ? availability.openBadge : availability.currentBadge}
            </p>
          )}
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-cta">
            <a className="btn btn-solid slide-fill" href="#work">
              See selected work
            </a>
            <a className="btn btn-ghost slide-fill" href={profile.cv} target="_blank" rel="noopener">
              Download CV
            </a>
          </div>
          <ul className="hero-stats" aria-label="At a glance">
            {stats.map((stat) => (
              <li key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>
        <Portrait />
      </div>
    </section>
  );
}
