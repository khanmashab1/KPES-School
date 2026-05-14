const subjects = [
  { name: 'English', marks: 85 },
  { name: 'Mathematics', marks: 78 },
  { name: 'Science', marks: 82 },
  { name: 'Urdu', marks: 88 },
  { name: 'Islamiyat', marks: 79 },
]

export default function ResultsCard() {
  const avg = Math.round(subjects.reduce((s, sub) => s + sub.marks, 0) / subjects.length)

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div>
          <h3 style={{ fontSize: 18, marginBottom: 4 }}>📊 Academic Results</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Mid-term examination</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 32, fontWeight: 700, color: avg >= 80 ? 'var(--success)' : 'var(--warning)' }}>{avg}%</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Average</div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {subjects.map(sub => (
          <div key={sub.name} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 80, fontSize: 13, fontWeight: 500, flexShrink: 0 }}>{sub.name}</div>
            <div style={{ flex: 1, height: 8, borderRadius: 4, background: 'var(--border)', overflow: 'hidden' }}>
              <div style={{ width: `${sub.marks}%`, height: '100%', borderRadius: 4, background: sub.marks >= 80 ? 'var(--success)' : sub.marks >= 60 ? 'var(--warning)' : 'var(--danger)', transition: 'width 0.5s' }} />
            </div>
            <div style={{ width: 36, textAlign: 'right', fontSize: 13, fontWeight: 600 }}>{sub.marks}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 16, padding: 12, borderRadius: 12, background: 'var(--bg)', fontSize: 12, color: 'var(--text-muted)', textAlign: 'center' }}>
        Based on mid-term examinations — Full report available on request
      </div>
    </div>
  )
}
