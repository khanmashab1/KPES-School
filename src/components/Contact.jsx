import toast from 'react-hot-toast'

export default function Contact() {
  const handleSubmit = e => {
    e.preventDefault()
    toast.success('Demo mode – This will go live in final version')
  }

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-label">Get in Touch</div>
        <h2 className="section-title">We&rsquo;d Love to <em>Hear From You</em></h2>
        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-detail">
              <div className="contact-icon">📍</div>
              <div>
                <h4>Address</h4>
                <p>Block 10, Street 2, Salmiya<br />Kuwait</p>
              </div>
            </div>
            <div className="contact-detail">
              <div className="contact-icon">📞</div>
              <div>
                <h4>Phone</h4>
                <p>+965 2571 2345</p>
              </div>
            </div>
            <div className="contact-detail">
              <div className="contact-icon">✉️</div>
              <div>
                <h4>Email</h4>
                <p>info@kpes.edu.kw</p>
              </div>
            </div>
            <div className="contact-detail">
              <div className="contact-icon">🕐</div>
              <div>
                <h4>Working Hours</h4>
                <p>Sunday – Thursday<br />7:00 AM – 1:30 PM</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="Your name" />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="your@email.com" />
              </div>
            </div>
            <div className="form-group">
              <label>Subject</label>
              <input type="text" placeholder="How can we help?" />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea placeholder="Your message..." />
            </div>
            <button type="submit" className="btn-submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  )
}
