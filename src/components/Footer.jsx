const quickLinks = ['Home', 'About', 'Admissions', 'Contact']
const programs = ['Kindergarten', 'Primary', 'Middle School', 'Islamic Studies']

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="/" className="nav-logo" style={{ display: 'inline-flex' }}>
              <div className="nav-logo-badge">K</div>
              <div className="nav-logo-text">
                <strong>KPES</strong>
                <span>Kuwait Pakistan English School</span>
              </div>
            </a>
            <p>Providing quality education since 2002. Nurturing future leaders with academic excellence and Islamic values in the heart of Salmiya, Kuwait.</p>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map(l => (
                <li key={l}><a href={`#${l.toLowerCase()}`}>{l}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Programs</h4>
            <ul>
              {programs.map(p => (
                <li key={p}><a href="#academics">{p}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Follow Us</h4>
            <ul>
              <li><a href="#">Facebook</a></li>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">YouTube</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Kuwait Pakistan English School. All rights reserved.</span>
          <span>Designed with care for KPES</span>
        </div>
      </div>
    </footer>
  )
}
