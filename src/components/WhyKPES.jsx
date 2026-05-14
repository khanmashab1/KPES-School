const grades = [
  {
    icon: '🎨',
    title: 'Kindergarten',
    desc: 'Play-based learning that nurtures creativity, social skills, and early literacy in a warm, caring environment.',
    tag: 'Ages 3–5',
  },
  {
    icon: '📖',
    title: 'Primary',
    desc: 'Building strong foundations in English, Math, Science, and Urdu with dedicated subject teachers.',
    tag: 'Classes I–V',
  },
  {
    icon: '🔬',
    title: 'Middle School',
    desc: 'Advanced curriculum with lab-based sciences, computer studies, and leadership development programs.',
    tag: 'Classes VI–VIII',
  },
  {
    icon: '🕌',
    title: 'Islamic Studies',
    desc: 'Quran, Islamic teachings, and Arabic language integrated across all grade levels.',
    tag: 'All Grades',
  },
]

export default function WhyKPES() {
  return (
    <section className="academics">
      <div className="container">
        <div className="academics-header">
          <div>
            <div className="section-label">Academics</div>
            <h2 className="section-title">Education for <em>Every Stage</em></h2>
          </div>
          <p style={{ color: 'var(--text-muted)', maxWidth: 400, fontSize: 15, lineHeight: 1.7 }}>
            From Kindergarten through Middle School, our curriculum is designed to inspire curiosity and foster growth.
          </p>
        </div>
        <div className="grade-cards">
          {grades.map((g, i) => (
            <div key={i} className="grade-card">
              <div className="grade-icon">{g.icon}</div>
              <h3>{g.title}</h3>
              <p>{g.desc}</p>
              <div className="grade-tag">{g.tag}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
