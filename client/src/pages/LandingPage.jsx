import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCreateBatch } from '../hooks/useMutations'
import { useAllBatches } from '../hooks/useAllBatches'

export default function LandingPage() {
  const navigate = useNavigate()
  const { mutateAsync: createBatch, isPending } = useCreateBatch()
  const { data: batches = [], isLoading } = useAllBatches()

  const handleStart = async () => {
    const batch = await createBatch()
    navigate(`/batch/new/${batch.batchId}`)
  }

  const statusColor = {
    pending: '#6b7280',
    processing: '#2563eb',
    completed: '#16a34a',
    failed: '#dc2626',
  }

  const statusBg = {
    pending: '#f3f4f6',
    processing: '#dbeafe',
    completed: '#dcfce7',
    failed: '#fee2e2',
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #eff6ff, #eef2ff)',
      padding: 32,
    }}>
      <div style={{ maxWidth: 860, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 40 }}>

        {/* Hero */}
        <div style={{
          background: '#fff', borderRadius: 20,
          boxShadow: '0 8px 40px rgba(0,0,0,0.08)',
          padding: 48, textAlign: 'center'
        }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
  <button
    onClick={() => navigate('/settings')}
    style={{
      background: '#f3f4f6', color: '#374151', fontWeight: 600,
      fontSize: 13, padding: '8px 16px', borderRadius: 8,
      border: '1px solid #e5e7eb', cursor: 'pointer'
    }}
  >
    ⚙️ AI Settings
  </button>
</div>
<div style={{ fontSize: 48, marginBottom: 12 }}>🏦</div>
<h1 style={{ fontSize: 32, fontWeight: 800, color: '#111827' }}>Loan Risk Analyzer</h1>
          <p style={{ color: '#6b7280', marginTop: 10, fontSize: 16, lineHeight: 1.6 }}>
            Upload customer bank statements and get AI-powered risk assessments instantly.
          </p>
          <button
            onClick={handleStart}
            disabled={isPending}
            style={{
              marginTop: 28, background: isPending ? '#93c5fd' : '#2563eb',
              color: '#fff', fontWeight: 700, fontSize: 16,
              padding: '14px 40px', borderRadius: 12, border: 'none',
              cursor: 'pointer', transition: 'background 0.2s'
            }}
          >
            {isPending ? 'Creating...' : '+ Start New Batch'}
          </button>
        </div>

        {/* Existing Batches */}
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#111827', marginBottom: 16 }}>
            Previous Batches
          </h2>

          {isLoading && (
            <p style={{ color: '#9ca3af', fontSize: 14 }}>Loading batches...</p>
          )}

          {!isLoading && batches.length === 0 && (
            <div style={{
              background: '#fff', borderRadius: 16, padding: 32,
              textAlign: 'center', color: '#9ca3af', fontSize: 14,
              boxShadow: '0 1px 4px rgba(0,0,0,0.06)'
            }}>
              No batches yet. Start your first one above!
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
            {batches.map(batch => (
              <div
                key={batch.batchId}
                onClick={() => navigate(`/batch/${batch.batchId}`)}
                style={{
                  background: '#fff', borderRadius: 16, padding: 24,
                  boxShadow: '0 1px 6px rgba(0,0,0,0.07)',
                  cursor: 'pointer', transition: 'transform 0.15s, box-shadow 0.15s',
                  border: '1px solid #f3f4f6',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-2px)'
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.1)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 1px 6px rgba(0,0,0,0.07)'
                }}
              >
                {/* Status badge */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <span style={{
                    background: statusBg[batch.status] || '#f3f4f6',
                    color: statusColor[batch.status] || '#6b7280',
                    fontSize: 11, fontWeight: 700, padding: '3px 10px',
                    borderRadius: 999, textTransform: 'uppercase', letterSpacing: 0.5
                  }}>
                    {batch.status}
                  </span>
                  <span style={{ fontSize: 20 }}>
                    {batch.status === 'completed' ? '✅' : batch.status === 'failed' ? '❌' : batch.status === 'processing' ? '⏳' : '📋'}
                  </span>
                </div>

                {/* Batch ID */}
                <p style={{
                  fontSize: 11, fontFamily: 'monospace', color: '#9ca3af',
                  marginBottom: 12, wordBreak: 'break-all'
                }}>
                  {batch.batchId}
                </p>

                {/* Details */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
    <span style={{ color: '#6b7280' }}>Customers</span>
    <span style={{ fontWeight: 600, color: '#111827' }}>{batch.customerCount}</span>
  </div>
  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
  <span style={{ color: '#6b7280' }}>AI Provider</span>
  <span style={{ fontWeight: 600, color: '#111827' }}>{batch.aiProvider || '—'}</span>
</div>
<div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
  <span style={{ color: '#6b7280' }}>AI Model</span>
  <span style={{ fontWeight: 600, color: '#111827', fontSize: 11 }}>{batch.aiModel || '—'}</span>
</div>
  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
    <span style={{ color: '#6b7280' }}>Created</span>
    <span style={{ fontWeight: 600, color: '#111827' }}>
      {new Date(batch.createdAt).toLocaleDateString('en-IN', {
        day: 'numeric', month: 'short', year: 'numeric'
      })}
    </span>
  </div>
  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
    <span style={{ color: '#6b7280' }}>Last Analysed</span>
    <span style={{ fontWeight: 600, color: '#111827' }}>
      {batch.status === 'completed'
        ? new Date(batch.updatedAt).toLocaleDateString('en-IN', {
            day: 'numeric', month: 'short', year: 'numeric',
            hour: '2-digit', minute: '2-digit'
          })
        : '—'}
    </span>
  </div>
</div>

                <div style={{
                  marginTop: 16, paddingTop: 14, borderTop: '1px solid #f3f4f6',
                  fontSize: 13, color: '#2563eb', fontWeight: 500, textAlign: 'right'
                }}>
                  Open Batch →
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}