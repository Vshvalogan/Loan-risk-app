import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProviders, usePrompts, useProviderMutations, usePromptMutations } from '../hooks/useSettings'

const card = {
  background: '#fff', borderRadius: 16,
  boxShadow: '0 1px 6px rgba(0,0,0,0.07)', padding: 24
}

const input = {
  border: '1px solid #d1d5db', borderRadius: 8,
  padding: '8px 12px', fontSize: 13, outline: 'none', width: '100%'
}

const providerPresets = [
  { name: 'Groq', baseURL: 'https://api.groq.com/openai/v1', model: 'llama-3.3-70b-versatile' },
  { name: 'OpenAI', baseURL: 'https://api.openai.com/v1', model: 'gpt-4o' },
  { name: 'Cohere', baseURL: 'https://api.cohere.com/compatibility/v1', model: 'command-r-plus' },
  { name: 'Custom', baseURL: '', model: '' },
]

export default function SettingsPage() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('providers')

  // Providers
  const { data: providers = [] } = useProviders()
  const { add: addProv, activate: activateProv, remove: removeProv } = useProviderMutations()
  const [provForm, setProvForm] = useState({ name: 'Groq', apiKey: '', baseURL: 'https://api.groq.com/openai/v1', model: 'llama-3.3-70b-versatile' })
  const [showProvForm, setShowProvForm] = useState(false)

  // Prompts
  const { data: prompts = [] } = usePrompts()
  const { add: addProm, activate: activateProm, update: updateProm } = usePromptMutations()
  const [showPromptForm, setShowPromptForm] = useState(false)
  const [editingPrompt, setEditingPrompt] = useState(null)
  const [promptForm, setPromptForm] = useState({ name: '', systemPrompt: '', userPrompt: '' })

  const handlePreset = (preset) => {
    setProvForm(f => ({ ...f, name: preset.name, baseURL: preset.baseURL, model: preset.model }))
  }

  const handleAddProvider = async () => {
    if (!provForm.apiKey) return alert('API key is required')
    await addProv.mutateAsync(provForm)
    setProvForm({ name: 'Groq', apiKey: '', baseURL: 'https://api.groq.com/openai/v1', model: 'llama-3.3-70b-versatile' })
    setShowProvForm(false)
  }

  const handleAddPrompt = async () => {
    if (!promptForm.name || !promptForm.systemPrompt || !promptForm.userPrompt) return alert('All fields required')
    await addProm.mutateAsync(promptForm)
    setPromptForm({ name: '', systemPrompt: '', userPrompt: '' })
    setShowPromptForm(false)
  }

  const handleEditPrompt = (prompt) => {
    setEditingPrompt(prompt._id)
    setPromptForm({ name: prompt.name, systemPrompt: prompt.systemPrompt, userPrompt: prompt.userPrompt })
  }

  const handleUpdatePrompt = async () => {
    await updateProm.mutateAsync({ id: editingPrompt, data: promptForm })
    setEditingPrompt(null)
    setPromptForm({ name: '', systemPrompt: '', userPrompt: '' })
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f5f7fa', padding: 24 }}>
      <div style={{ maxWidth: 860, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24 }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <button
              onClick={() => navigate('/')}
              style={{ background: 'none', border: 'none', color: '#6b7280', fontSize: 13, cursor: 'pointer', marginBottom: 4 }}
            >
              ← Back to Home
            </button>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: '#111827' }}>⚙️ AI Settings</h1>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, background: '#e5e7eb', borderRadius: 10, padding: 4, width: 'fit-content' }}>
          {['providers', 'prompts'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding: '8px 20px', borderRadius: 8, border: 'none', cursor: 'pointer',
                fontWeight: 600, fontSize: 13, transition: 'all 0.15s',
                background: tab === t ? '#fff' : 'transparent',
                color: tab === t ? '#111827' : '#6b7280',
                boxShadow: tab === t ? '0 1px 4px rgba(0,0,0,0.1)' : 'none'
              }}
            >
              {t === 'providers' ? '🤖 AI Providers' : '📝 Prompts'}
            </button>
          ))}
        </div>

        {/* PROVIDERS TAB */}
        {tab === 'providers' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontWeight: 600, color: '#374151' }}>AI Providers ({providers.length})</h2>
              <button
                onClick={() => setShowProvForm(!showProvForm)}
                style={{
                  background: '#2563eb', color: '#fff', fontWeight: 600,
                  fontSize: 13, padding: '8px 16px', borderRadius: 8, border: 'none', cursor: 'pointer'
                }}
              >
                + Add Provider
              </button>
            </div>

            {/* Add Provider Form */}
            {showProvForm && (
              <div style={card}>
                <h3 style={{ fontWeight: 600, color: '#111827', marginBottom: 16 }}>New AI Provider</h3>

                {/* Presets */}
                <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 8 }}>Quick presets:</p>
                <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
                  {providerPresets.map(p => (
                    <button
                      key={p.name}
                      onClick={() => handlePreset(p)}
                      style={{
                        padding: '6px 14px', borderRadius: 8, fontSize: 12, fontWeight: 600,
                        border: '1px solid #d1d5db', background: provForm.name === p.name ? '#eff6ff' : '#f9fafb',
                        color: provForm.name === p.name ? '#2563eb' : '#374151', cursor: 'pointer'
                      }}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 500, color: '#374151', display: 'block', marginBottom: 4 }}>Provider Name</label>
                    <input style={input} value={provForm.name} onChange={e => setProvForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Groq" />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 500, color: '#374151', display: 'block', marginBottom: 4 }}>API Key *</label>
                    <input style={input} type="password" value={provForm.apiKey} onChange={e => setProvForm(f => ({ ...f, apiKey: e.target.value }))} placeholder="sk-..." />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 500, color: '#374151', display: 'block', marginBottom: 4 }}>Base URL</label>
                    <input style={input} value={provForm.baseURL} onChange={e => setProvForm(f => ({ ...f, baseURL: e.target.value }))} placeholder="https://api.groq.com/openai/v1" />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 500, color: '#374151', display: 'block', marginBottom: 4 }}>Model</label>
                    <input style={input} value={provForm.model} onChange={e => setProvForm(f => ({ ...f, model: e.target.value }))} placeholder="llama-3.3-70b-versatile" />
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      onClick={handleAddProvider}
                      style={{ background: '#2563eb', color: '#fff', fontWeight: 600, fontSize: 13, padding: '10px 20px', borderRadius: 8, border: 'none', cursor: 'pointer' }}
                    >
                      Save Provider
                    </button>
                    <button
                      onClick={() => setShowProvForm(false)}
                      style={{ background: '#f3f4f6', color: '#374151', fontWeight: 600, fontSize: 13, padding: '10px 20px', borderRadius: 8, border: 'none', cursor: 'pointer' }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Provider Cards */}
            {providers.length === 0 && (
              <div style={{ ...card, textAlign: 'center', color: '#9ca3af', fontSize: 14 }}>
                No providers yet. Add one above.
              </div>
            )}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
              {providers.map(p => (
                <div key={p._id} style={{
                  ...card,
                  border: p.isActive ? '2px solid #2563eb' : '1px solid #e5e7eb',
                  position: 'relative'
                }}>
                  {p.isActive && (
                    <span style={{
                      position: 'absolute', top: 12, right: 12,
                      background: '#dcfce7', color: '#16a34a',
                      fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 999
                    }}>
                      ACTIVE
                    </span>
                  )}
                  <h3 style={{ fontWeight: 700, color: '#111827', fontSize: 16, marginBottom: 12 }}>{p.name}</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
                    <div style={{ fontSize: 12, color: '#6b7280' }}>
                      <span style={{ fontWeight: 500 }}>Model: </span>{p.model}
                    </div>
                    <div style={{ fontSize: 12, color: '#6b7280', wordBreak: 'break-all' }}>
                      <span style={{ fontWeight: 500 }}>URL: </span>{p.baseURL}
                    </div>
                    <div style={{ fontSize: 12, color: '#6b7280' }}>
                      <span style={{ fontWeight: 500 }}>Key: </span>{'•'.repeat(12)}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {!p.isActive && (
                      <button
                        onClick={() => activateProv.mutate(p._id)}
                        style={{
                          background: '#eff6ff', color: '#2563eb', fontWeight: 600,
                          fontSize: 12, padding: '6px 14px', borderRadius: 8, border: '1px solid #bfdbfe', cursor: 'pointer'
                        }}
                      >
                        Set Active
                      </button>
                    )}
                    <button
                      onClick={() => removeProv.mutate(p._id)}
                      style={{
                        background: '#fef2f2', color: '#dc2626', fontWeight: 600,
                        fontSize: 12, padding: '6px 14px', borderRadius: 8, border: '1px solid #fecaca', cursor: 'pointer'
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROMPTS TAB */}
        {tab === 'prompts' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontWeight: 600, color: '#374151' }}>AI Prompts ({prompts.length})</h2>
              <button
                onClick={() => { setShowPromptForm(!showPromptForm); setEditingPrompt(null) }}
                style={{
                  background: '#2563eb', color: '#fff', fontWeight: 600,
                  fontSize: 13, padding: '8px 16px', borderRadius: 8, border: 'none', cursor: 'pointer'
                }}
              >
                + Add Prompt
              </button>
            </div>

            {/* Add/Edit Prompt Form */}
            {(showPromptForm || editingPrompt) && (
              <div style={card}>
                <h3 style={{ fontWeight: 600, color: '#111827', marginBottom: 16 }}>
                  {editingPrompt ? 'Edit Prompt' : 'New Prompt'}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 500, color: '#374151', display: 'block', marginBottom: 4 }}>Prompt Name</label>
                    <input style={input} value={promptForm.name} onChange={e => setPromptForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Default Risk Prompt" />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 500, color: '#374151', display: 'block', marginBottom: 4 }}>System Prompt</label>
                    <textarea
                      style={{ ...input, height: 100, resize: 'vertical', fontFamily: 'inherit' }}
                      value={promptForm.systemPrompt}
                      onChange={e => setPromptForm(f => ({ ...f, systemPrompt: e.target.value }))}
                      placeholder="You are a senior bank credit risk analyst..."
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 500, color: '#374151', display: 'block', marginBottom: 4 }}>
                      User Prompt
                      <span style={{ color: '#9ca3af', fontWeight: 400, marginLeft: 8 }}>
                        Use {'{{BANK_STATEMENT}}'}, {'{{CIBIL_SCORE}}'}, {'{{CIBIL_REPORT}}'} as placeholders
                      </span>
                    </label>
                    <textarea
                      style={{ ...input, height: 200, resize: 'vertical', fontFamily: 'monospace', fontSize: 12 }}
                      value={promptForm.userPrompt}
                      onChange={e => setPromptForm(f => ({ ...f, userPrompt: e.target.value }))}
                      placeholder="Analyze the following... {{BANK_STATEMENT}}"
                    />
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      onClick={editingPrompt ? handleUpdatePrompt : handleAddPrompt}
                      style={{ background: '#2563eb', color: '#fff', fontWeight: 600, fontSize: 13, padding: '10px 20px', borderRadius: 8, border: 'none', cursor: 'pointer' }}
                    >
                      {editingPrompt ? 'Update Prompt' : 'Save Prompt'}
                    </button>
                    <button
                      onClick={() => { setShowPromptForm(false); setEditingPrompt(null) }}
                      style={{ background: '#f3f4f6', color: '#374151', fontWeight: 600, fontSize: 13, padding: '10px 20px', borderRadius: 8, border: 'none', cursor: 'pointer' }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Prompt Cards */}
            {prompts.length === 0 && (
              <div style={{ ...card, textAlign: 'center', color: '#9ca3af', fontSize: 14 }}>
                No prompts yet. Add one above.
              </div>
            )}
            {prompts.map(p => (
              <div key={p._id} style={{
                ...card,
                border: p.isActive ? '2px solid #2563eb' : '1px solid #e5e7eb',
                position: 'relative'
              }}>
                {p.isActive && (
                  <span style={{
                    position: 'absolute', top: 16, right: 16,
                    background: '#dcfce7', color: '#16a34a',
                    fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 999
                  }}>
                    ACTIVE
                  </span>
                )}
                <h3 style={{ fontWeight: 700, color: '#111827', marginBottom: 8 }}>{p.name}</h3>
                <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 4 }}>
                  <span style={{ fontWeight: 500 }}>System: </span>
                  {p.systemPrompt.slice(0, 100)}...
                </p>
                <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 16 }}>
                  <span style={{ fontWeight: 500 }}>User: </span>
                  {p.userPrompt.slice(0, 100)}...
                </p>
                <div style={{ display: 'flex', gap: 8 }}>
                  {!p.isActive && (
                    <button
                      onClick={() => activateProm.mutate(p._id)}
                      style={{
                        background: '#eff6ff', color: '#2563eb', fontWeight: 600,
                        fontSize: 12, padding: '6px 14px', borderRadius: 8, border: '1px solid #bfdbfe', cursor: 'pointer'
                      }}
                    >
                      Set Active
                    </button>
                  )}
                  <button
                    onClick={() => handleEditPrompt(p)}
                    style={{
                      background: '#f9fafb', color: '#374151', fontWeight: 600,
                      fontSize: 12, padding: '6px 14px', borderRadius: 8, border: '1px solid #e5e7eb', cursor: 'pointer'
                    }}
                  >
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}