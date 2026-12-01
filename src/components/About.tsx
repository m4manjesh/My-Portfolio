import { about, skillGroups } from '../data/content';

export function About() {
  return (
    <section className="section about" id="about">
      <div className="wrap about-grid">
        <div>
          <p className="kicker">About</p>
          <h2>{about.heading}</h2>
        </div>
        <div className="about-body">
          <p>{about.story}</p>
          <ul className="principles">
            {about.principles.map((p) => (
              <li key={p.title}>
                <b>{p.title}</b> {p.text}
              </li>
            ))}
          </ul>
          <div className="skill-groups">
            {skillGroups.map((group) => (
              <div key={group.name}>
                <h3>{group.name}</h3>
                <ul className="skills">
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
