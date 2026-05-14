import { Link } from 'react-router-dom'

const steps = [
  { num: '01', title: 'Enquiry', desc: 'Submit an online enquiry or visit our campus in Salmiya for admissions information.' },
  { num: '02', title: 'Document Submission', desc: 'Submit required documents including previous report cards and passport copies.' },
  { num: '03', title: 'Assessment', desc: 'Students undergo a simple assessment to determine appropriate grade placement.' },
  { num: '04', title: 'Enrollment', desc: 'Complete the enrollment process and officially join the KPES family!' },
]

export default function Admissions() {
  return (
    <section id="admissions" className="admissions-section">
      <div className="container">
        <div className="section-label">Admissions</div>
        <h2 className="section-title">Your Journey <em>Starts Here</em></h2>
        <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.6)', marginTop: 16, lineHeight: 1.7, maxWidth: 500 }}>
          Joining KPES is simple. Follow these four steps and become part of our thriving school community.
        </p>

        <div className="admission-steps">
          {steps.map((s, i) => (
            <div key={i} className="admission-step">
              <div className="step-num">{s.num}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="admissions-cta">
          <div>
            <strong>Ready to apply?</strong>
            <p>Contact our admissions office for more information.</p>
          </div>
          <Link to="/login" className="btn-hero-primary" style={{ flexShrink: 0 }}>
            Enroll Now &rarr;
          </Link>
        </div>
      </div>
    </section>
  )
}
