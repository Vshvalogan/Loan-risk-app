export default function StatusPill({ status }) {
    const colors = {
      pending: { background: '#f3f4f6', color: '#6b7280' },
      processing: { background: '#dbeafe', color: '#1d4ed8' },
      done: { background: '#dcfce7', color: '#166534' },
      error: { background: '#fee2e2', color: '#991b1b' },
    }
    const style = colors[status] || { background: '#f3f4f6', color: '#6b7280' }
    return (
      <span style={{ ...style, padding: '2px 8px', borderRadius: 6, fontSize: 11, fontWeight: 600 }}>
        {status}
      </span>
    )
  }