import SectionHeading from './SectionHeading.jsx'
import { skillGroups } from '../data/skills.js'

function ProficiencyDots({ level, max = 5 }) {
  return (
    <span className="proficiency-dots" aria-hidden="true">
      {Array.from({ length: max }).map((_, i) => (
        <span key={i} className={`dot ${i < level ? 'filled' : ''}`}></span>
      ))}
    </span>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <SectionHeading
        eyebrow="// 02. skills"
        title="Stack"
        subtitle="Tools and languages I use to build and ship."
      />

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div key={group.category} className="skill-group">
            <h3>{group.category}</h3>
            <ul>
              {group.skills.map((skill) => (
                <li key={skill.name} className="skill-chip">
                  <span className="skill-name">{skill.name}</span>
                  <ProficiencyDots level={skill.level} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
