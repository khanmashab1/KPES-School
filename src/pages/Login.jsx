import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../App'
import toast from 'react-hot-toast'
import DarkModeToggle from '../components/DarkModeToggle'

export default function Login() {
  const { setSession } = useAuth()
  const [email, setEmail] = useState('parent@demo.com')
  const [password, setPassword] = useState('dec2026')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    if (!email || !password) {
      toast.error('Please enter email and password')
      return
    }
    setLoading(true)
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) {
      toast.error('Invalid credentials. Try parent@demo.com / dec2026')
      return
    }
    setSession(data.session)
    toast.success('Welcome back!')
    navigate('/portal')
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: 'var(--bg)' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 40, maxWidth: 480, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: 'var(--text)' }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 18 }}>K</div>
            <div style={{ fontWeight: 700, fontSize: 18 }}>KPES Portal</div>
          </Link>
          <DarkModeToggle />
        </div>

        <div className="card" style={{ padding: 40 }}>
          <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Parent Login</h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: 32, fontSize: 15 }}>Sign in to access your child's dashboard</p>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div>
              <label>Email Address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="parent@demo.com" />
            </div>
            <div>
              <label>Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password" />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px 28px', fontSize: 16 }} disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div style={{ marginTop: 32, padding: 16, background: 'var(--bg)', borderRadius: 12, fontSize: 13, color: 'var(--text-muted)' }}>
            <strong style={{ color: 'var(--text)' }}>Demo Credentials:</strong><br />
            Email: parent@demo.com<br />
            Password: dec2026
          </div>
        </div>

        <p style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: 'var(--text-muted)' }}>
          <Link to="/" style={{ color: 'var(--primary)', textDecoration: 'none' }}>← Back to Home</Link>
        </p>
      </div>

      <div style={{ flex: 1, display: 'none', background: 'linear-gradient(135deg, var(--primary-dark), var(--primary))', alignItems: 'center', justifyContent: 'center', padding: 40, color: '#fff' }}
        className="login-bg">
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 72, fontWeight: 800, opacity: 0.15, marginBottom: 16 }}>KPES</div>
          <h2 style={{ fontSize: 32, marginBottom: 12 }}>Welcome to the<br />Parent Portal</h2>
          <p style={{ opacity: 0.8, fontSize: 16 }}>Track attendance, homework,<br />fees, and more — all in one place.</p>
        </div>
      </div>

      <style>{`
        @media (min-width: 900px) { .login-bg { display: flex !important; } }
      `}</style>
    </div>
  )
}
