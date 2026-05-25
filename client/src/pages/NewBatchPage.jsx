import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useBatch } from '../hooks/useBatch'
import { useCustomers } from '../hooks/useCustomers'
import { useAddCustomer, useStartAnalysis, useDeleteCustomer } from '../hooks/useMutations'
import FileUploadInput from '../components/FileUploadInput'
import LoadingOverlay from '../components/LoadingOverlay'

const card = {
  background: '#fff', borderRadius: 16,
  boxShadow: '0 1px 6px rgba(0,0,0,0.07)', padding: 24
}

export default function NewBatchPage() {
  const { batchId } = useParams()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [bankStatement, setBankStatement] = useState(null)
  const [cibilReport, setCibilReport] = useState(null)
  const [cibilScore, setCibilScore] = useState('')
  const [copied, setCopied] = useState(false)
  const prevStatus = useRef(null)

  const { data: batch } = useBatch(batchId, true)
  const { data: customers = [], refetch } = useCustomers(batchId)
  const { mutateAsync: addCustomer, isPending: adding } = useAddCustomer(batchId)
  const { mutateAsync: startAnalysis, isPending: analyzing } = useStartAnalysis(batchId)
  const { mutateAsync: removeCustomer } = useDeleteCustomer(batchId)

  useEffect(() => {
    if (prevStatus.current !== null && prevStatus.current !== 'completed' && batch?.status === 'completed') {
      navigate(`/batch/${batchId}/results`)
    }
    prevStatus.current = batch?.status
  }, [batch?.status, batchId, navigate])

  const handleAdd = async (e) => {
    e.preventDefault()
    const fd = new FormData()
    fd.append('name', name)
    fd.append('bankStatement', bankStatement)
    if (cibilReport) fd.append('cibilReport', cibilReport)
    if (cibilScore) fd.append('cibilScoreManual', cibilScore)
    await addCustomer(fd)
    setName(''); setBankStatement(null); setCibilReport(null); setCibilScore('')
    e.target.reset()
    refetch()
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(batchId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const isProcessing = batch?.status === 'processing'

  return (
    <div style={{ minHeight: '100vh', background: '#f5f7fa', padding: 24 }}>
      {isProcessing && <LoadingOverlay message="Analyzing customers with AI... please wait" />}
      <div style={{ maxWidth: 640, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>

        {/* Header */}
        <div style={{ ...card, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <button
              onClick={() => navigate('/')}
              style={{ background: 'none', color: '#6b7280', fontSize: 13, marginBottom: 6, padding: 0, cursor: 'pointer' }}
            >
              ← Back to Home
            </button>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: '#111827' }}>New Batch</h1>
            <p style={{ fontSize: 11, color: '#9ca3af', marginTop: 4, fontFamily: 'monospace' }}>{batchId}</p>
          </div>
          <button
            onClick={handleCopy}
            style={{ background: '#f3f4f6', padding: '6px 14px', borderRadius: 8, fontSize: 13, fontWeight: 500, color: '#374151' }}
          >
            {copied ? '✅ Copied' : '📋 Copy ID'}
          </button>
        </div>

        {/* Upload Form */}
        <div style={card}>
          <h2 style={{ fontWeight: 600, color: '#111827', marginBottom: 16 }}>Add Customer</h2>
          <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <label style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>
                Customer Name <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <input
                type="text" required value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rahul Sharma"
                style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '8px 12px', fontSize: 13, outline: 'none' }}
              />
            </div>
            <FileUploadInput label="Bank Statement (PDF)" name="bankStatement" required onChange={(e) => setBankStatement(e.target.files[0])} />
            <FileUploadInput label="CIBIL Report (PDF, optional)" name="cibilReport" onChange={(e) => setCibilReport(e.target.files[0])} />
            {!cibilReport && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <label style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>Manual CIBIL Score (optional)</label>
                <input
                  type="number" min="300" max="900"
                  value={cibilScore} onChange={(e) => setCibilScore(e.target.value)}
                  placeholder="e.g. 720"
                  style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '8px 12px', fontSize: 13, outline: 'none' }}
                />
              </div>
            )}
            <button
              type="submit" disabled={adding || !bankStatement}
              style={{
                background: adding || !bankStatement ? '#93c5fd' : '#2563eb',
                color: '#fff', fontWeight: 600, fontSize: 15,
                padding: '12px 0', borderRadius: 12, width: '100%', border: 'none', cursor: 'pointer'
              }}
            >
              {adding ? 'Adding...' : 'Add Customer'}
            </button>
          </form>
        </div>

        {/* Customer Queue */}
        {customers.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h2 style={{ fontWeight: 600, color: '#374151' }}>Added Customers ({customers.length})</h2>
            {customers.map((c) => (
              <div key={c._id} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12,
                padding: '12px 16px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: '50%', background: '#dbeafe',
                    color: '#1d4ed8', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', fontWeight: 700, fontSize: 14
                  }}>
                    {c.name[0].toUpperCase()}
                  </div>
                  <span style={{ fontWeight: 500, color: '#111827' }}>{c.name}</span>
                </div>
                <button
                  onClick={() => removeCustomer(c._id)}
                  style={{ color: '#ef4444', background: 'none', fontSize: 13, fontWeight: 500, border: 'none', cursor: 'pointer' }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Analyze CTA */}
        {customers.length > 0 && batch?.status === 'pending' && (
          <button
            onClick={() => startAnalysis()}
            disabled={analyzing}
            style={{
              background: analyzing ? '#86efac' : '#16a34a',
              color: '#fff', fontWeight: 700, fontSize: 17,
              padding: '16px 0', borderRadius: 14, width: '100%',
              border: 'none', cursor: 'pointer'
            }}
          >
            {analyzing ? 'Starting...' : '🚀 Analyze All Customers'}
          </button>
        )}
      </div>
    </div>
  )
}