/* ── Mock Supabase client for demo ── */

const MOCK_STUDENTS = [
  { id: 1, full_name: 'Ahmed Hassan', class: 'V', section: 'A', admission_no: 'KP-2024-001', parent_email: 'parent@demo.com' },
  { id: 2, full_name: 'Fatima Hassan', class: 'III', section: 'B', admission_no: 'KP-2024-002', parent_email: 'parent@demo.com' },
]

const MOCK_ATTENDANCE = [
  ...[...Array(20)].map((_, i) => ({
    id: i + 1, student_id: 1,
    status: (['present','present','present','absent','late'])[i % 5],
    date: new Date(Date.now() - i * 86400000).toISOString().split('T')[0],
  })),
  ...[...Array(20)].map((_, i) => ({
    id: 21 + i, student_id: 2,
    status: (['present','present','present','present','late'])[i % 5],
    date: new Date(Date.now() - i * 86400000).toISOString().split('T')[0],
  })),
]

const MOCK_HOMEWORK = [
  { id: 1, class: 'V', subject: 'Mathematics', description: 'Complete exercise 4B (questions 1–10)', due_date: '2026-05-20' },
  { id: 2, class: 'V', subject: 'Science', description: 'Draw and label the parts of a flower', due_date: '2026-05-22' },
  { id: 3, class: 'V', subject: 'English', description: 'Write a paragraph on "My Favorite Book"', due_date: '2026-05-25' },
  { id: 4, class: 'III', subject: 'English', description: 'Learn spelling words list 12', due_date: '2026-05-21' },
  { id: 5, class: 'III', subject: 'Mathematics', description: 'Practice times tables (6–10)', due_date: '2026-05-23' },
  { id: 6, class: 'III', subject: 'Urdu', description: 'Write 5 sentences about your family', due_date: '2026-05-26' },
]

const MOCK_FEES = [
  { id: 1, student_id: 1, amount_KD: 120, due_date: '2026-04-01', status: 'paid' },
  { id: 2, student_id: 1, amount_KD: 120, due_date: '2026-05-01', status: 'paid' },
  { id: 3, student_id: 1, amount_KD: 120, due_date: '2026-06-01', status: 'pending' },
  { id: 4, student_id: 2, amount_KD: 110, due_date: '2026-04-01', status: 'paid' },
  { id: 5, student_id: 2, amount_KD: 110, due_date: '2026-05-01', status: 'pending' },
  { id: 6, student_id: 2, amount_KD: 110, due_date: '2026-06-01', status: 'pending' },
]

const TABLES = {
  students: MOCK_STUDENTS,
  attendance: MOCK_ATTENDANCE,
  homework: MOCK_HOMEWORK,
  fees: MOCK_FEES,
}

let currentSession = null
const listeners = []

class QueryBuilder {
  constructor(table) {
    this._table = table
    this._filters = []
    this._orderField = null
    this._orderAsc = true
    this._limitCount = null
  }

  select() { return this }

  eq(field, value) {
    this._filters.push((item) => item[field] === value)
    return this
  }

  order(field, { ascending } = {}) {
    this._orderField = field
    this._orderAsc = ascending !== false
    return this
  }

  limit(n) { this._limitCount = n; return this }

  then(resolve) {
    let data = [...(TABLES[this._table] || [])]
    for (const fn of this._filters) data = data.filter(fn)
    if (this._orderField) {
      data.sort((a, b) => {
        const av = a[this._orderField], bv = b[this._orderField]
        return av < bv ? (this._orderAsc ? -1 : 1) : av > bv ? (this._orderAsc ? 1 : -1) : 0
      })
    }
    if (this._limitCount) data = data.slice(0, this._limitCount)
    return Promise.resolve({ data, error: null }).then(resolve)
  }
}

export const supabase = {
  auth: {
    getSession: () => Promise.resolve({ data: { session: currentSession }, error: null }),
    onAuthStateChange: (cb) => {
      listeners.push(cb)
      setTimeout(() => cb('INITIAL_SESSION', currentSession), 0)
      return { data: { subscription: { unsubscribe: () => {} } } }
    },
    signInWithPassword: ({ email, password }) => {
      if (email === 'parent@demo.com' && password === 'dec2026') {
        currentSession = { user: { email } }
        listeners.forEach(fn => fn('SIGNED_IN', currentSession))
        return Promise.resolve({ data: { session: currentSession }, error: null })
      }
      return Promise.resolve({ data: { session: null }, error: new Error('Invalid login credentials') })
    },
    signOut: () => {
      currentSession = null
      listeners.forEach(fn => fn('SIGNED_OUT', null))
      return Promise.resolve({ error: null })
    },
  },
  from: (table) => new QueryBuilder(table),
}
