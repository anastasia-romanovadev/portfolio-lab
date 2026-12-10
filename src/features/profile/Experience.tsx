import { experience } from "./profile";
import "./profile.scss";

export function Experience({ projects = false }: { projects?: boolean }) {
  return (
    <>
      {projects && (
        <p className="profile-lead">
          Коммерческие проекты, над которыми я работала в командах.
        </p>
      )}
      {experience.map((job) => (
        <article className="profile-section" key={job.company}>
          <p className="profile-meta">{projects ? job.company : job.period}</p>
          <h3>{projects ? job.project : job.company}</h3>
          {!projects && <p className="profile-role">Frontend-разработчик</p>}
          <p>{job.description}</p>
          <ul>
            {job.contributions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <ul className="skill-list" aria-label="Технологии">
            {job.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      ))}
    </>
  );
}
