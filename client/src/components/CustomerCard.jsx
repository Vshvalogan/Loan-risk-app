import StatusPill from './StatusPill'

export default function CustomerCard({ customer, onDelete }) {
  return (
    <div style={{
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
          {customer.name[0].toUpperCase()}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <span style={{ fontWeight: 500, color: '#111827' }}>{customer.name}</span>
          <StatusPill status={customer.status} />
        </div>
      </div>
      {customer.status === 'pending' && (
        <button
          onClick={() => onDelete(customer._id)}
          style={{ color: '#ef4444', background: 'none', fontSize: 13, fontWeight: 500 }}
        >
          Remove
        </button>
      )}
    </div>
  )
}