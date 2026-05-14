import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../App'
import DarkModeToggle from '../components/DarkModeToggle'
import AttendanceCard from '../components/AttendanceCard'
import HomeworkList from '../components/HomeworkList'
import ResultsCard from '../components/ResultsCard'
import FeesTable from '../components/FeesTable'
import Circulars from '../components/Circulars'
import CalendarView from '../components/CalendarView'
import toast from 'react-hot-toast'

export default function Portal() {
  const { session, setSession } = useAuth()
  const navigate = useNavigate()
  const [students, setStudents] = useState([])
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!session?.user?.email) return
    setLoading(true)
    supabase
      .from('students')
      .select('*')
      .eq('parent_email', session.user.email)
      .then(({ data, error }) => {
        if (!error && data?.length > 0) {
          setStudents(data)
          setSelectedStudent(data[0])
        }
        setLoading(false)
      })
  }, [session])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setSession(null)
    toast.success('Logged out successfully')
    navigate('/login')
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <header style={{ background: 'var(--bg-card)', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, zIndex: 100 }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text)' }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 16 }}>K</div>
            </Link>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>Parent Portal</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{session?.user?.email}</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <DarkModeToggle />
            <button onClick={handleLogout} className="btn btn-ghost" style={{ fontSize: 13 }}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="container" style={{ paddingTop: 32, paddingBottom: 64 }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: 80, color: 'var(--text-muted)' }}>Loading your dashboard...</div>
        ) : students.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 80 }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>👋</div>
            <h2 style={{ marginBottom: 8 }}>Welcome to the Parent Portal</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 8 }}>
              No students linked to your account yet.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 24 }}>
              Expected email: <strong>parent@demo.com</strong> — linked to Ahmed Hassan & Fatima Hassan
            </p>
            <button onClick={handleLogout} className="btn btn-primary">Sign Out</button>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16, marginBottom: 32 }}>
              <div>
                <h1 style={{ fontSize: 28, fontWeight: 700 }}>Welcome back, Parent</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: 15 }}>Here's your children's progress overview</p>
              </div>

              {students.length > 1 && (
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {students.map(s => (
                    <button key={s.id} onClick={() => setSelectedStudent(s)}
                      className={`btn ${selectedStudent?.id === s.id ? 'btn-primary' : 'btn-ghost'}`}
                      style={{ padding: '8px 16px', fontSize: 13 }}
                    >
                      {s.full_name}
                      <span style={{ opacity: 0.6, fontSize: 11 }}>({s.class}-{s.section})</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {selectedStudent && (
              <>
                <div style={{ marginBottom: 24, padding: 16, borderRadius: 12, background: 'var(--bg)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <strong style={{ fontSize: 18 }}>{selectedStudent.full_name}</strong>
                  <span className="badge badge-paid" style={{ fontSize: 12 }}>Class {selectedStudent.class} — Section {selectedStudent.section}</span>
                  <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Admission No: {selectedStudent.admission_no}</span>
                </div>

                <div className="grid-2" style={{ marginBottom: 24 }}>
                  <AttendanceCard studentId={selectedStudent.id} />
                  <CalendarView studentClass={selectedStudent.class} />
                </div>

                <div style={{ marginBottom: 24 }}>
                  <HomeworkList studentClass={selectedStudent.class} />
                </div>

                <div className="grid-2" style={{ marginBottom: 24 }}>
                  <ResultsCard />
                  <FeesTable studentId={selectedStudent.id} studentName={selectedStudent.full_name} />
                </div>

                <div style={{ marginBottom: 24 }}>
                  <Circulars />
                </div>

                <div style={{ textAlign: 'center', padding: 24, fontSize: 13, color: 'var(--text-muted)' }}>
                  <p>This is a demo portal for pitch purposes. The real version will include SMS notifications, online fee payment, and a teacher's app.</p>
                </div>
              </>
            )}
          </>
        )}
      </main>
    </div>
  )
}
