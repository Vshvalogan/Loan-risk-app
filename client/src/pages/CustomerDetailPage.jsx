import { useParams, useNavigate } from 'react-router-dom'
import { useCustomer } from '../hooks/useCustomer'
import RiskScoreMeter from '../components/RiskScoreMeter'
import RiskBadge from '../components/RiskBadge'
import EligibilityBadge from '../components/EligibilityBadge'

const card = {
  background: '#fff', borderRadius: 16,
  boxShadow: '0 1px 6px rgba(0,0,0,0.07)', padding: 24
}

export default function CustomerDetailPage() {
  const { batchId, customerId } = useParams()
  const navigate = useNavigate()
  const { data: customer, isLoading } = useCustomer(batchId, customerId)

  if (isLoading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6b7280' }}>
      Loading...
    </div>
  )
  if (!customer) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6b7280' }}>
      Customer not found.
    </div>
  )

  const { analysis } = customer

  return (
    <div style={{ minHeight: '100vh', background: '#f5f7fa', padding: 24 }}>
      <div style={{ maxWidth: 640, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>

        <button
          onClick={() => navigate(`/batch/${batchId}/results`)}
          style={{ background: 'none', color: '#2563eb', fontSize: 14, alignSelf: 'flex-start' }}
        >
          ← Back to Results
        </button>

        {/* Header */}
        <div style={{ ...card, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: '#111827' }}>{customer.name}</h1>
            {customer.rank && <p style={{ fontSize: 13, color: '#9ca3af', marginTop: 4 }}>Rank #{customer.rank}</p>}
          </div>
          <EligibilityBadge eligibility={analysis?.eligibility} />
        </div>

        {/* Score */}
        <div style={{ ...card, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <RiskScoreMeter score={analysis?.riskScore} />
          <RiskBadge category={analysis?.riskCategory} />
        </div>

        {/* Summary */}
        <div style={card}>
          <h2 style={{ fontWeight: 600, color: '#111827', marginBottom: 10 }}>Summary</h2>
          <p style={{ color: '#4b5563', lineHeight: 1.7, fontSize: 14 }}>{analysis?.summary || 'No summary available.'}</p>
        </div>

        {/* Key Flags */}
        <div style={card}>
          <h2 style={{ fontWeight: 600, color: '#111827', marginBottom: 12 }}>Key Flags</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {(analysis?.keyFlags || []).map((flag, i) => (
              <div key={i} style={{
                fontSize: 13, color: '#374151', background: '#f9fafb',
                borderRadius: 8, padding: '8px 12px'
              }}>
                {flag}
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Limit */}
        <div style={{ ...card, textAlign: 'center' }}>
          <p style={{ fontSize: 13, color: '#6b7280', marginBottom: 6 }}>Recommended Loan Limit</p>
          <p style={{ fontSize: 40, fontWeight: 700, color: '#16a34a' }}>
            ₹{analysis?.recommendedLimit?.toLocaleString('en-IN') || 0}
          </p>
        </div>

      </div>
    </div>
  )
}