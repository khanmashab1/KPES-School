export default function AboutSection() {
  return (
    <section id="about" className="why">
      <div className="container">
        <div className="section-label">About Us</div>
        <div className="why-grid">
          <div className="why-text">
            <h2 className="section-title">A Legacy of <em>Excellence</em> Since 2002</h2>
            <p>
              Kuwait Pakistan English School (KPES) is a premier English-medium institution located in Salmiya, Kuwait.
              Established in 2002, we have been committed to providing quality education that blends the British curriculum
              with Islamic values and Pakistani cultural heritage.
            </p>
            <div className="why-features">
              <div className="why-feature">
                <div className="why-feature-icon">👩‍🏫</div>
                <div>
                  <h4>Qualified Teachers</h4>
                  <p>Experienced and certified faculty dedicated to nurturing each child&rsquo;s potential.</p>
                </div>
              </div>
              <div className="why-feature">
                <div className="why-feature-icon">🕌</div>
                <div>
                  <h4>Islamic Values</h4>
                  <p>Integrating Islamic teachings with academic excellence for strong moral foundations.</p>
                </div>
              </div>
              <div className="why-feature">
                <div className="why-feature-icon">🏫</div>
                <div>
                  <h4>Modern Facilities</h4>
                  <p>Science labs, computer lab, library, sports facilities, and spacious classrooms.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="why-visual">
            <div className="why-visual-stat">
              <strong>500+</strong>
              <span>Students Enrolled</span>
            </div>
            <div className="why-visual-stat">
              <strong>40+</strong>
              <span>Qualified Teachers</span>
            </div>
            <div className="why-visual-stat">
              <strong>20+</strong>
              <span>Years of Excellence</span>
            </div>
            <div className="why-visual-stat">
              <strong>KG–VIII</strong>
              <span>Grade Levels</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
