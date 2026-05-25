export default function EligibilityBadge({ eligibility }) {
    const colors = {
      Approved: { background: '#22c55e', color: '#fff' },
      Conditional: { background: '#eab308', color: '#fff' },
      Rejected: { background: '#ef4444', color: '#fff' },
    }
    const style = colors[eligibility] || { background: '#9ca3af', color: '#fff' }
    return (
      <span style={{ ...style, padding: '4px 14px', borderRadius: 999, fontSize: 13, fontWeight: 700 }}>
        {eligibility || 'Pending'}
      </span>
    )
  }