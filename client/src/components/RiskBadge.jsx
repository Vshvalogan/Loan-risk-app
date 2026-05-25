export default function RiskBadge({ category }) {
    const colors = {
      Low: { background: '#dcfce7', color: '#166534' },
      Medium: { background: '#fef9c3', color: '#854d0e' },
      High: { background: '#ffedd5', color: '#9a3412' },
      'Very High': { background: '#fee2e2', color: '#991b1b' },
    }
    const style = colors[category] || { background: '#f3f4f6', color: '#6b7280' }
    return (
      <span style={{ ...style, padding: '2px 10px', borderRadius: 999, fontSize: 12, fontWeight: 600 }}>
        {category || 'N/A'}
      </span>
    )
  }