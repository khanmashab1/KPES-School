import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section id="hero" className="hero" style={{ paddingTop: 72 }}>
      <div className="hero-bg-orbs">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>
      <div className="hero-grid-lines" />

      <div className="hero-content">
        <div className="hero-badge">Recognized by Ministry of Private Education</div>

        <h1>
          Kuwait Pakistan
          <em>English School</em>
        </h1>

        <div className="hero-divider" />

        <p>
          Nurturing young minds with academic excellence, Islamic values,
          and modern education in the heart of Salmiya since 2002.
        </p>

        <div className="hero-stats">
          <div className="hero-stat">
            <strong>500+</strong>
            <span>Students</span>
          </div>
          <div className="hero-stat">
            <strong>20+</strong>
            <span>Years</span>
          </div>
          <div className="hero-stat">
            <strong>KG–VIII</strong>
            <span>Grade Levels</span>
          </div>
        </div>

        <div className="hero-btns">
          <Link to="/login" className="btn-hero-primary">
            Parent Portal &rarr;
          </Link>
          <a href="#admissions" className="btn-hero-secondary">
            Apply Now
          </a>
        </div>
      </div>

      <div className="hero-right">
        <div className="hero-card">
          <div className="hero-card-icon">📚</div>
          <h3>British Curriculum</h3>
          <p>Cambridge-aligned education from Kindergarten to Class VIII</p>
        </div>
        <div className="hero-card">
          <div className="hero-card-icon">🕌</div>
          <h3>Islamic Values</h3>
          <p>Faith &amp; character development alongside academic excellence</p>
        </div>
        <div className="hero-card">
          <div className="hero-card-icon">👩‍🏫</div>
          <h3>Expert Faculty</h3>
          <p>Dedicated, qualified teachers nurturing every child&rsquo;s potential</p>
        </div>
      </div>
    </section>
  )
}
