import SectionHeading from './SectionHeading.jsx'
import { timeline } from '../data/timeline.js'

export default function Timeline() {
  return (
    <section id="timeline" className="section timeline-section">
      <SectionHeading eyebrow="// 04. education & experience" title="Where I've been" />

      <div className="timeline">
        {timeline.map((item) => (
          <div key={item.id} className="timeline-item">
            <div className="timeline-marker">
              <span className={`timeline-dot ${item.type}`}></span>
            </div>
            <div className="timeline-content">
              <span className="timeline-type">{item.type}</span>
              <h3>{item.title}</h3>
              <p className="timeline-org">
                {item.org} <span className="timeline-period">· {item.period}</span>
              </p>
              <p className="timeline-description">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
