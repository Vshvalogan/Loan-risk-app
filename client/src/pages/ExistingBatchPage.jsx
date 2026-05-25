import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useBatch } from '../hooks/useBatch'
import { useCustomers } from '../hooks/useCustomers'
import { useStartAnalysis } from '../hooks/useMutations'
import RiskBadge from '../components/RiskBadge'
import EligibilityBadge from '../components/EligibilityBadge'
import RiskScoreMeter from '../components/RiskScoreMeter'
import LoadingOverlay from '../components/LoadingOverlay'
import StatusPill from '../components/StatusPill'

const card = {
  background: '#fff', borderRadius: 16,
  boxShadow: '0 1px 6px rgba(0,0,0,0.07)', padding: 24
}

export default function ExistingBatchPage() {
  const { batchId } = useParams()
  const navigate = useNavigate()
  const [selectedCustomer, setSelectedCustomer] = useState(null)

  const { data: batch } = useBatch(batchId, true)
  const { data: customers = [] } = useCustomers(batchId, true)
  const { mutateAsync: startAnalysis, isPending: analyzing } = useStartAnalysis(batchId)

  const isProcessing = batch?.status === 'processing'

  const handleReanalyse = async () => {
    // Reset batch status to pending on backend then re-analyse
    await startAnalysis()
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f5f7fa', padding: 24 }}>
      {isProcessing && <LoadingOverlay message="Re-analysing customers with AI... please wait" />}
      <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>

        {/* Header */}
        <div style={{ ...card, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <button
              onClick={() => navigate('/')}
              style={{ background: 'none', color: '#6b7280', fontSize: 13, marginBottom: 6, padding: 0, cursor: 'pointer', border: 'none' }}
            >
              ← Back to Home
            </button>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: '#111827' }}>Batch</h1>
            <p style={{ fontSize: 11, color: '#9ca3af', marginTop: 4, fontFamily: 'monospace' }}>{batchId}</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              onClick={() => navigate(`/batch/${batchId}/results`)}
              style={{
                background: '#eff6ff', color: '#2563eb', fontWeight: 600,
                fontSize: 13, padding: '8px 16px', borderRadius: 8,
                border: '1px solid #bfdbfe', cursor: 'pointer'
              }}
            >
              📊 View Results
            </button>
            <button
              onClick={handleReanalyse}
              disabled={analyzing || isProcessing}
              style={{
                background: analyzing || isProcessing ? '#86efac' : '#16a34a',
                color: '#fff', fontWeight: 600, fontSize: 13,
                padding: '8px 16px', borderRadius: 8, border: 'none', cursor: 'pointer'
              }}
            >
              {analyzing || isProcessing ? '⏳ Analysing...' : '🔄 Re-Analyse All'}
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>

          {/* Customer List */}
          <div style={{ flex: '0 0 300px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h2 style={{ fontWeight: 600, color: '#374151', fontSize: 15 }}>
              Customers ({customers.length})
            </h2>
            {customers.length === 0 && (
              <p style={{ color: '#9ca3af', fontSize: 13 }}>No customers in this batch.</p>
            )}
            {customers.map((c) => (
              <div
                key={c._id}
                onClick={() => setSelectedCustomer(c)}
                style={{
                  background: selectedCustomer?._id === c._id ? '#eff6ff' : '#fff',
                  border: selectedCustomer?._id === c._id ? '2px solid #2563eb' : '1px solid #e5e7eb',
                  borderRadius: 12, padding: '14px 16px', cursor: 'pointer',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.05)', transition: 'all 0.15s'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <div style={{
                    width: 34, height: 34, borderRadius: '50%', background: '#dbeafe',
                    color: '#1d4ed8', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', fontWeight: 700, fontSize: 13, flexShrink: 0
                  }}>
                    {c.name[0].toUpperCase()}
                  </div>
                  <div>
                    <p style={{ fontWeight: 600, color: '#111827', fontSize: 14 }}>{c.name}</p>
                    <StatusPill status={c.status} />
                  </div>
                </div>
                {c.status === 'done' && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <RiskBadge category={c.analysis?.riskCategory} />
                    <span style={{ fontSize: 12, color: '#6b7280' }}>Score: {c.analysis?.riskScore}</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Customer Detail Panel */}
          <div style={{ flex: 1 }}>
            {!selectedCustomer ? (
              <div style={{
                ...card, display: 'flex', alignItems: 'center', justifyContent: 'center',
                minHeight: 300, color: '#9ca3af', fontSize: 14, flexDirection: 'column', gap: 8
              }}>
                <span style={{ fontSize: 32 }}>👈</span>
                <p>Select a customer to view details</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

                {/* Customer Header */}
                <div style={{ ...card, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h2 style={{ fontSize: 20, fontWeight: 700, color: '#111827' }}>{selectedCustomer.name}</h2>
                    {selectedCustomer.rank && (
                      <p style={{ fontSize: 13, color: '#9ca3af', marginTop: 2 }}>Rank #{selectedCustomer.rank}</p>
                    )}
                  </div>
                  <EligibilityBadge eligibility={selectedCustomer.analysis?.eligibility} />
                </div>

                {selectedCustomer.status === 'error' && (
                  <div style={{ ...card, background: '#fef2f2', border: '1px solid #fecaca' }}>
                    <p style={{ color: '#dc2626', fontSize: 13 }}>
                      ❌ Analysis failed: {selectedCustomer.errorMessage}
                    </p>
                  </div>
                )}

                {selectedCustomer.status === 'done' && (
                  <>
                    {/* Risk Score */}
                    <div style={{ ...card, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                      <RiskScoreMeter score={selectedCustomer.analysis?.riskScore} />
                      <RiskBadge category={selectedCustomer.analysis?.riskCategory} />
                    </div>

                    {/* Summary */}
                    <div style={card}>
                      <h3 style={{ fontWeight: 600, color: '#111827', marginBottom: 10 }}>Summary</h3>
                      <p style={{ color: '#4b5563', lineHeight: 1.7, fontSize: 14 }}>
                        {selectedCustomer.analysis?.summary || 'No summary available.'}
                      </p>
                    </div>

                    {/* Key Flags */}
                    <div style={card}>
                      <h3 style={{ fontWeight: 600, color: '#111827', marginBottom: 12 }}>Key Flags</h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {(selectedCustomer.analysis?.keyFlags || []).map((flag, i) => (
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
                      <p style={{ fontSize: 36, fontWeight: 700, color: '#16a34a' }}>
                        ₹{selectedCustomer.analysis?.recommendedLimit?.toLocaleString('en-IN') || 0}
                      </p>
                    </div>
                  </>
                )}

                {selectedCustomer.status === 'pending' && (
                  <div style={{ ...card, textAlign: 'center', color: '#6b7280', fontSize: 14 }}>
                    ⏳ This customer hasn't been analysed yet. Click Re-Analyse All to run analysis.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}