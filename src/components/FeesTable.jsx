import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { jsPDF } from 'jspdf'
import toast from 'react-hot-toast'

export default function FeesTable({ studentId, studentName }) {
  const [fees, setFees] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!studentId) return
    setLoading(true)
    supabase
      .from('fees')
      .select('*')
      .eq('student_id', studentId)
      .order('due_date', { ascending: true })
      .then(({ data, error }) => {
        if (!error) setFees(data || [])
        setLoading(false)
      })
  }, [studentId])

  const downloadReceipt = (fee) => {
    const doc = new jsPDF()
    doc.setFontSize(20)
    doc.text('KUWAIT PAKISTAN ENGLISH SCHOOL', 105, 30, { align: 'center' })
    doc.setFontSize(12)
    doc.text('Fee Receipt', 105, 42, { align: 'center' })
    doc.setDrawColor(26, 77, 140)
    doc.line(20, 48, 190, 48)
    doc.setFontSize(11)
    doc.text(`Student: ${studentName || 'N/A'}`, 20, 60)
    doc.text(`Amount: ${fee.amount_KD} KD`, 20, 70)
    doc.text(`Due Date: ${new Date(fee.due_date).toLocaleDateString('en-GB')}`, 20, 80)
    doc.text(`Status: ${fee.status.toUpperCase()}`, 20, 90)
    doc.setDrawColor(200)
    doc.line(20, 96, 190, 96)
    doc.setFontSize(9)
    doc.text('This is a computer-generated receipt for demo purposes.', 105, 110, { align: 'center' })
    doc.save(`receipt-${studentName?.replace(/\s+/g, '-') || 'student'}.pdf`)
    toast.success('Receipt downloaded!')
  }

  if (loading) return <div className="card"><div style={{color:'var(--text-muted)'}}>Loading fees...</div></div>

  return (
    <div className="card">
      <h3 style={{ fontSize: 18, marginBottom: 16 }}>💰 Fee Status</h3>

      {fees.length > 0 ? (
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Amount (KD)</th>
                <th>Due Date</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {fees.map(f => (
                <tr key={f.id}>
                  <td style={{ fontWeight: 600 }}>{f.amount_KD.toFixed(2)}</td>
                  <td style={{ color: 'var(--text-muted)', fontSize: 14 }}>{new Date(f.due_date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                  <td><span className={`badge badge-${f.status}`}>{f.status}</span></td>
                  <td>
                    <button onClick={() => downloadReceipt(f)} className="btn btn-ghost" style={{ padding: '4px 12px', fontSize: 12 }}>
                      Download Receipt
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div style={{ padding: 24, textAlign: 'center', color: 'var(--text-muted)' }}>No fee records found.</div>
      )}
    </div>
  )
}
