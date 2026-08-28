import { useState, useMemo } from 'react'
import SectionHeading from './SectionHeading.jsx'
import ProjectCard from './ProjectCard.jsx'
import { projects } from '../data/projects.js'

const FILTERS = ['All', 'TASK', 'PERSONAL']

export default function Projects() {
  const [filter, setFilter] = useState('All')

  const filtered = useMemo(() => {
    if (filter === 'All') return projects
    if (filter === 'TASK') return projects.filter((p) => p.tag.startsWith('TASK'))
    return projects.filter((p) => p.tag === 'PERSONAL')
  }, [filter])

  return (
    <section id="projects" className="section projects">
      <SectionHeading
        eyebrow="// 03. projects"
        title="Build log"
        subtitle="Internship tasks and personal builds, shipped in order."
      />

      <div className="project-filters">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`filter-chip ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'TASK' ? 'Internship' : f}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
