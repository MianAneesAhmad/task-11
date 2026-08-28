export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-grid" aria-hidden="true"></div>
      <div className="crosshair top-left" aria-hidden="true"></div>
      <div className="crosshair top-right" aria-hidden="true"></div>
      <div className="crosshair bottom-left" aria-hidden="true"></div>
      <div className="crosshair bottom-right" aria-hidden="true"></div>

      <div className="hero-inner">
        <div className="hero-text">
          <p className="hero-eyebrow">$ whoami</p>
          <h1>
            Mian Anees Ahmad
            <span className="cursor" aria-hidden="true"></span>
          </h1>
          <p className="hero-title">Software Engineering Student &amp; Front-End Developer</p>
          <p className="hero-intro">
            I build clean, functional interfaces and ship them — from Bootstrap
            clones to full React applications, one internship task at a time.
            Currently a 5th-semester Software Engineering student, learning
            in public.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-photo-wrap">
          <div className="hero-photo-ring" aria-hidden="true"></div>
          <img
            src="/profile.jpg"
            alt="Portrait of Mian Anees Ahmad"
            className="hero-photo"
          />
          <span className="status-chip">
            <span className="status-dot"></span>
            Available for internships
          </span>
        </div>
      </div>
    </section>
  )
}
