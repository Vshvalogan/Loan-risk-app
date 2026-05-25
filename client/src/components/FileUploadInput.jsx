export default function FileUploadInput({ label, name, onChange, required = false }) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <label style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>
          {label} {required && <span style={{ color: '#ef4444' }}>*</span>}
        </label>
        <input
          type="file" name={name} accept="application/pdf" onChange={onChange}
          style={{
            fontSize: 13, color: '#6b7280', border: '1px solid #d1d5db',
            borderRadius: 8, padding: 6, background: '#f9fafb', cursor: 'pointer'
          }}
        />
      </div>
    )
  }