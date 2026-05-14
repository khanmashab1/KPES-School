const circulars = [
  {
    title: 'Winter Uniform Change',
    date: '2026-04-01',
    content: 'All students are required to wear winter uniform starting April 2026. Navy blue blazers and grey trousers/skirts are mandatory.',
    icon: '🧥',
  },
  {
    title: 'Parent-Teacher Meeting',
    date: '2026-05-25',
    content: 'The scheduled Parent-Teacher meeting for all classes will be held on May 25, 2026, from 8:00 AM to 12:00 PM.',
    icon: '📅',
  },
]

export default function Circulars() {
  return (
    <div className="card">
      <h3 style={{ fontSize: 18, marginBottom: 16 }}>📢 Circulars & Notices</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {circulars.map((c, i) => (
          <div key={i} style={{ display: 'flex', gap: 12, padding: 12, borderRadius: 12, background: 'var(--bg)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 28, flexShrink: 0 }}>{c.icon}</div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <strong style={{ fontSize: 14 }}>{c.title}</strong>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{new Date(c.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5 }}>{c.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
