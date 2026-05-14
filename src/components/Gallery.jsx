const cards = [
  {
    icon: '🏛️',
    title: 'Our Campus',
    desc: 'Purpose-built facilities with modern classrooms, science laboratories, a computer lab, and a well-stocked library spread across a safe, secure campus in Salmiya.',
    label: 'Discover Our Campus',
    href: '#about',
    cls: 'info-card-1',
    char: 'C',
  },
  {
    icon: '⚽',
    title: 'Sports & Activities',
    desc: 'We believe in holistic development with dedicated sports facilities, indoor play areas, and a range of extracurricular activities including arts, debates, and cultural events.',
    label: 'See Activities',
    href: '#about',
    cls: 'info-card-2',
    char: 'S',
  },
  {
    icon: '🤝',
    title: 'Community & Values',
    desc: 'KPES fosters a strong sense of community with regular parent-teacher meetings, cultural celebrations, and character-building programs rooted in Islamic values.',
    label: 'Our Community',
    href: '#about',
    cls: 'info-card-3',
    char: 'V',
  },
]

export default function Gallery() {
  return (
    <section className="info-strip">
      <div className="container">
        <div className="section-label">Our School</div>
        <h2 className="section-title">More Than a <em>School</em></h2>
        <div className="info-cards">
          {cards.map((c, i) => (
            <div key={i} className={`info-card ${c.cls}`} data-char={c.char}>
              <div className="info-card-icon">{c.icon}</div>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
              <a href={c.href}>{c.label}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
