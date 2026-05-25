import { useParams, useNavigate } from 'react-router-dom'
import { useCustomers } from '../hooks/useCustomers'
import RiskBadge from '../components/RiskBadge'
import EligibilityBadge from '../components/EligibilityBadge'

const rowBg = { Low: '#f0fdf4', Medium: '#fefce8', High: '#fff7ed', 'Very High': '#fef2f2' }

export default function ResultsPage() {
  const { batchId } = useParams()
  const navigate = useNavigate()
  const { data: customers = [] } = useCustomers(batchId, true)

  const done = customers.filter(c => c.status === 'done')
  const approved = done.filter(c => c.analysis.eligibility === 'Approved').length
  const conditional = done.filter(c => c.analysis.eligibility === 'Conditional').length
  const rejected = done.filter(c => c.analysis.eligibility === 'Rejected').length

  const stats = [
    { label: 'Total', value: customers.length, color: '#111827' },
    { label: 'Approved', value: approved, color: '#16a34a' },
    { label: 'Conditional', value: conditional, color: '#ca8a04' },
    { label: 'Rejected', value: rejected, color: '#dc2626' },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#f5f7fa', padding: 24 }}>
      <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24 }}>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: '#111827' }}>Analysis Results</h1>
          <button
  onClick={() => navigate(`/batch/${batchId}`)}
  style={{ 
    background: '#eff6ff', color: '#2563eb', fontSize: 14,
    padding: '8px 16px', borderRadius: 8, fontWeight: 500,
    border: '1px solid #bfdbfe', cursor: 'pointer'
  }}
>
  ← Back to Dashboard
</button>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {stats.map(s => (
            <div key={s.label} style={{
              background: '#fff', borderRadius: 14, padding: '20px 16px',
              textAlign: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.06)'
            }}>
              <p style={{ fontSize: 32, fontWeight: 700, color: s.color }}>{s.value}</p>
              <p style={{ fontSize: 13, color: '#6b7280', marginTop: 4 }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Table */}
        <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 1px 4px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr style={{ background: '#f9fafb', color: '#6b7280', fontSize: 12, textTransform: 'uppercase' }}>
                {['Rank', 'Name', 'Risk Score', 'Category', 'Eligibility', 'Recommended Limit', ''].map(h => (
                  <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c._id} style={{ borderTop: '1px solid #f3f4f6', background: rowBg[c.analysis?.riskCategory] || '#fff' }}>
                  <td style={{ padding: '12px 16px', fontWeight: 700, color: '#9ca3af' }}>#{c.rank || '—'}</td>
                  <td style={{ padding: '12px 16px', fontWeight: 500, color: '#111827' }}>{c.name}</td>
                  <td style={{ padding: '12px 16px', fontWeight: 700 }}>{c.analysis?.riskScore ?? '—'}</td>
                  <td style={{ padding: '12px 16px' }}><RiskBadge category={c.analysis?.riskCategory} /></td>
                  <td style={{ padding: '12px 16px' }}><EligibilityBadge eligibility={c.analysis?.eligibility} /></td>
                  <td style={{ padding: '12px 16px' }}>₹{c.analysis?.recommendedLimit?.toLocaleString('en-IN') || 0}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <button
                      onClick={() => navigate(`/batch/${batchId}/customers/${c._id}`)}
                      style={{ background: 'none', color: '#2563eb', fontSize: 13, fontWeight: 500 }}
                    >
                      View Details →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}