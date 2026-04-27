import React from 'react'

const styles = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 12, marginBottom: 20 },
  card: { background: '#fff', borderRadius: 10, padding: '16px 18px', borderLeft: '4px solid', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' },
  label: { fontSize: 11, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 },
  value: { fontSize: 28, fontWeight: 700, lineHeight: 1 },
  sub: { fontSize: 11, color: '#9ca3af', marginTop: 5 },
}

const CARDS = [
  { key: 'total',    label: 'Total Hot Leads',    borderColor: '#378ADD', valueColor: '#185FA5' },
  { key: 'proses',   label: 'In Process',          borderColor: '#1D9E75', valueColor: '#0F6E56' },
  { key: 'approved', label: 'Converted (PPD+)',    borderColor: '#639922', valueColor: '#3B6D11' },
  { key: 'cancel',   label: 'Cancelled',           borderColor: '#BA7517', valueColor: '#854F0B' },
  { key: 'reject',   label: 'Rejected',            borderColor: '#E24B4A', valueColor: '#A32D2D' },
]

export default function KPICards({ data }) {
  const sd = data.statusData
  const total    = Object.values(sd).reduce((a, b) => a + b, 0)
  const proses   = sd['PROSES'] || 0
  const cancel   = sd['CANCEL PROSES'] || 0
  const reject   = sd['REJECT'] || 0
  const approved = (sd['APPROVE']||0)+(sd['PPD']||0)+(sd['PO']||0)+(sd['SRE']||0)+(sd['CA']||0)
  const pct = (a, b) => b === 0 ? 0 : Math.round(a / b * 100)
  const fmt = n => n.toLocaleString('id-ID')

  const values = {
    total:    { v: fmt(total),    sub: 'Semua status' },
    proses:   { v: fmt(proses),   sub: `${pct(proses,total)}% dari total` },
    approved: { v: fmt(approved), sub: `${pct(approved,total)}% conversion rate` },
    cancel:   { v: fmt(cancel),   sub: `${pct(cancel,total)}% cancel rate` },
    reject:   { v: fmt(reject),   sub: `${pct(reject,total)}% reject rate` },
  }

  return (
    <div style={styles.grid}>
      {CARDS.map(c => (
        <div key={c.key} style={{ ...styles.card, borderLeftColor: c.borderColor }}>
          <div style={styles.label}>{c.label}</div>
          <div style={{ ...styles.value, color: c.valueColor }}>{values[c.key].v}</div>
          <div style={styles.sub}>{values[c.key].sub}</div>
        </div>
      ))}
    </div>
  )
}
