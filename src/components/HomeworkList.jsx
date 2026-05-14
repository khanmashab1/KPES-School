import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

const teachers = [
  { name: 'Ms. Sarah Ahmed', subject: 'Math', avatar: '🧮' },
  { name: 'Mr. Khalid Ali', subject: 'Science', avatar: '🔬' },
  { name: 'Ms. Fatima Khan', subject: 'English', avatar: '📖' },
  { name: 'Mr. Hassan Raza', subject: 'Urdu', avatar: '📝' },
  { name: 'Ms. Ayesha Malik', subject: 'Islamiyat', avatar: '🕌' },
]

export default function HomeworkList({ studentClass }) {
  const [homework, setHomework] = useState([])
  const [loading, setLoading] = useState(true)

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

  const getTeacher = (subject) => teachers.find(t => t.subject.toLowerCase() === subject.toLowerCase())

  if (loading) return <div className="card"><div style={{color:'var(--text-muted)'}}>Loading homework...</div></div>

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h3 style={{ fontSize: 18 }}>📚 Homework</h3>
        <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Class {studentClass}</span>
      </div>

      {homework.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {homework.map(h => {
            const teacher = getTeacher(h.subject)
            const overdue = new Date(h.due_date) < new Date()
            return (
              <div key={h.id} style={{ display: 'flex', gap: 12, padding: 12, borderRadius: 12, background: 'var(--bg)', alignItems: 'center' }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>
                  {teacher?.avatar || '📄'}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <strong style={{ fontSize: 14 }}>{h.subject}</strong>
                      {teacher && <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 8 }}>— {teacher.name}</span>}
                    </div>
                    <span className={`badge ${overdue ? 'badge-overdue' : 'badge-pending'}`} style={{ fontSize: 11 }}>
                      {overdue ? 'Overdue' : 'Pending'}
                    </span>
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4, lineHeight: 1.4 }}>{h.description}</p>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
                    Due: {new Date(h.due_date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div style={{ padding: '24px 0', textAlign: 'center', color: 'var(--text-muted)', fontSize: 14 }}>
          No homework assigned for this class yet.
        </div>
      )}
    </div>
  )
}
