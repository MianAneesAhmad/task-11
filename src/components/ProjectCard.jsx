export default function ProjectCard({ project }) {
  const { tag, version, status, name, description, tech, github, live } = project

  return (
    <article className="project-card">
      <div className="project-card-head">
        <span className="project-tag">{tag}</span>
        <span className={`status-pill ${status}`}>
          <span className="status-dot"></span>
          {status === 'live' ? 'Deployed' : 'In progress'}
        </span>
      </div>

      <h3 className="project-name">{name}</h3>
      <p className="project-version">{version}</p>
      <p className="project-description">{description}</p>

      <ul className="tech-tags">
        {tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <div className="project-links">
        <a href={github} target="_blank" rel="noopener noreferrer" className="project-link">
          <svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" />
          </svg>
          Code
        </a>
        <a href={live} target="_blank" rel="noopener noreferrer" className="project-link primary">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
            <path
              d="M6 2H2v12h12v-4M9 2h5v5M14 2L7 9"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Live demo
        </a>
      </div>
    </article>
  )
}
