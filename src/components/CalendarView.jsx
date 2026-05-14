import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export default function CalendarView({ studentClass }) {
  const [homework, setHomework] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth())
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear())

  useEffect(() => {
    if (!studentClass) return
    setLoading(true)
    supabase
      .from('homework')
      .select('*')
      .eq('class', studentClass)
      .order('due_date', { ascending: true })
      .then(({ data, error }) => {
        if (!error) setHomework(data || [])
        setLoading(false)
      })
  }, [studentClass])

  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December']
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()
  const firstDay = new Date(currentYear, currentMonth, 1).getDay()

  const homeworkByDate = {}
  homework.forEach(h => {
    const d = new Date(h.due_date)
    if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
      const key = d.getDate()
      if (!homeworkByDate[key]) homeworkByDate[key] = []
      homeworkByDate[key].push(h)
    }
  })

  const prevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1) }
    else setCurrentMonth(m => m - 1)
  }
  const nextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1) }
    else setCurrentMonth(m => m + 1)
  }

  if (loading) return <div className="card"><div style={{color:'var(--text-muted)'}}>Loading calendar...</div></div>

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h3 style={{ fontSize: 18 }}>📅 Homework Calendar</h3>
        <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Class {studentClass}</span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <button onClick={prevMonth} className="btn btn-ghost" style={{ padding: '4px 12px' }}>←</button>
        <strong style={{ fontSize: 16 }}>{monthNames[currentMonth]} {currentYear}</strong>
        <button onClick={nextMonth} className="btn btn-ghost" style={{ padding: '4px 12px' }}>→</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, textAlign: 'center' }}>
        {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => (
          <div key={d} style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, padding: 8 }}>{d}</div>
        ))}
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1
          const hw = homeworkByDate[day] || []
          const hasHw = hw.length > 0
          return (
            <div key={day} style={{ position: 'relative', padding: 8, borderRadius: 8, background: hasHw ? 'rgba(46,125,50,0.1)' : 'transparent', fontSize: 14, fontWeight: hasHw ? 600 : 400, cursor: hasHw ? 'pointer' : 'default' }}
              title={hasHw ? hw.map(h => `${h.subject}: ${h.description}`).join(' | ') : ''}
            >
              {day}
              {hasHw && <div style={{ position: 'absolute', bottom: 2, left: '50%', transform: 'translateX(-50%)', width: 4, height: 4, borderRadius: '50%', background: 'var(--secondary)' }} />}
            </div>
          )
        })}
      </div>

      {Object.keys(homeworkByDate).length > 0 && (
        <div style={{ marginTop: 16, padding: 12, borderRadius: 12, background: 'var(--bg)', fontSize: 12, color: 'var(--text-muted)' }}>
          <strong style={{ color: 'var(--text)' }}>Upcoming Deadlines:</strong>
          <ul style={{ marginTop: 8, paddingLeft: 16 }}>
            {Object.entries(homeworkByDate).sort((a,b) => a[0] - b[0]).slice(0, 5).map(([day, hw]) => (
              <li key={day} style={{ marginBottom: 4 }}>
                <strong>{monthNames[currentMonth]} {day}</strong> — {hw.map(h => `${h.subject} (${h.description})`).join(', ')}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
