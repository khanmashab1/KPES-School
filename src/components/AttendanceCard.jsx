import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export default function AttendanceCard({ studentId }) {
  const [attendance, setAttendance] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!studentId) return
    setLoading(true)
    supabase
      .from('attendance')
      .select('*')
      .eq('student_id', studentId)
      .order('date', { ascending: false })
      .limit(30)
      .then(({ data, error }) => {
        if (!error) setAttendance(data || [])
        setLoading(false)
      })
  }, [studentId])

  const present = attendance.filter(a => a.status === 'present').length
  const total = attendance.length
  const pct = total > 0 ? Math.round((present / total) * 100) : 0
  const recent = attendance.slice(0, 5)

  if (loading) return <div className="card"><div style={{color:'var(--text-muted)'}}>Loading attendance...</div></div>

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div>
          <h3 style={{ fontSize: 18, marginBottom: 4 }}>Attendance</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Current month</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 32, fontWeight: 700, color: pct >= 80 ? 'var(--success)' : pct >= 50 ? 'var(--warning)' : 'var(--danger)' }}>{pct}%</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Present</div>
        </div>
      </div>

      {recent.length > 0 ? (
        <div>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>Last 5 days</p>
          <div style={{ display: 'flex', gap: 8 }}>
            {recent.map(a => (
              <div key={a.id} style={{ textAlign: 'center' }}>
                <div className={`attendance-dot badge-${a.status}`} style={{ width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 8, fontSize: 12, fontWeight: 600 }}>
                  {a.status === 'present' ? 'P' : a.status === 'absent' ? 'A' : 'L'}
                </div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>{new Date(a.date).getDate()}/{new Date(a.date).getMonth()+1}</div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ padding: '24px 0', textAlign: 'center', color: 'var(--text-muted)', fontSize: 14 }}>
          No attendance records yet. Add data in Supabase to see it here.
        </div>
      )}
    </div>
  )
}
