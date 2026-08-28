import SectionHeading from './SectionHeading.jsx'

const FACTS = [
  { label: 'Based in', value: 'Nowshera, KPK, Pakistan' },
  { label: 'Studying', value: 'Software Engineering' },
  { label: 'Semester', value: '5th · CGPA 3.6' },
  { label: 'Currently', value: 'Interning at FentixTech' },
]

export default function About() {
  return (
    <section id="about" className="section about">
      <SectionHeading eyebrow="// 01. about" title="About me" />

      <div className="about-grid">
        <div className="about-text">
          <p>
            I'm a Software Engineering student at Abdul Wali Khan University
            Mardan, currently in my 5th semester. My interest in development
            started with plain HTML and CSS clone builds, and has grown into
            building full React applications with proper state management
            and component structure.
          </p>
          <p>
            I'm currently completing a remote web development internship at{' '}
            <strong>FentixTech</strong>, where each task has pushed me a step
            further — from static Bootstrap pages, to a JavaScript e-commerce
            store, to React apps that talk to real APIs. This portfolio is
            the internship's final task, bringing all of that together into
            one deployed project.
          </p>
          <p>
            My goal is to keep building real, working software and grow into
            a strong full-stack engineer — gaining hands-on experience
            through internships like this one along the way.
          </p>
        </div>

        <div className="about-facts">
          {FACTS.map((fact) => (
            <div key={fact.label} className="fact-row">
              <span className="fact-label">{fact.label}</span>
              <span className="fact-value">{fact.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
