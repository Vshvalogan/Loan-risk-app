export default function RiskScoreMeter({ score }) {
    const clamp = Math.min(100, Math.max(0, score || 0))
    const color = clamp < 30 ? '#22c55e' : clamp < 60 ? '#eab308' : clamp < 80 ? '#f97316' : '#ef4444'
    const circumference = 2 * Math.PI * 54
    const offset = circumference - (clamp / 100) * circumference
  
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <svg width="140" height="140" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="54" fill="none" stroke="#e5e7eb" strokeWidth="12" />
          <circle
            cx="60" cy="60" r="54" fill="none"
            stroke={color} strokeWidth="12"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform="rotate(-90 60 60)"
            style={{ transition: 'stroke-dashoffset 0.6s ease' }}
          />
          <text x="60" y="65" textAnchor="middle" fontSize="22" fontWeight="bold" fill={color}>
            {clamp}
          </text>
        </svg>
        <p style={{ fontSize: 13, color: '#6b7280', marginTop: 4 }}>Risk Score (0–100)</p>
      </div>
    )
  }