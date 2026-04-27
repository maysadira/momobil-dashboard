import React from 'react'

const STATUS_ORDER  = ['PROSES','PPD','APPROVE','PO','SRE','CA','REJECT','CANCEL PROSES']
const STATUS_LABELS = { PROSES:'In Process', PPD:'PPD', APPROVE:'Approve', PO:'PO', SRE:'SRE', CA:'CA', REJECT:'Reject', 'CANCEL PROSES':'Cancelled' }
const STATUS_COLORS = { PROSES:'#378ADD', PPD:'#1D9E75', APPROVE:'#639922', PO:'#3B6D11', SRE:'#BA7517', CA:'#EF9F27', REJECT:'#E24B4A', 'CANCEL PROSES':'#888780' }

export default function Funnel({ data }) {
  const sd    = data.statusData
  const total = Object.values(sd).reduce((a, b) => a + b, 0)
  const max   = sd['PROSES'] || 1
  const pct   = (a, b) => b === 0 ? 0 : Math.round(a / b * 100)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      {STATUS_ORDER.map(k => {
        const v = sd[k] || 0
        const w = Math.round(v / max * 100)
        const c = STATUS_COLORS[k]
        return (
          <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ fontSize: 11, color: '#6b7280', width: 90, textAlign: 'right', flexShrink: 0 }}>
              {STATUS_LABELS[k]}
            </div>
            <div style={{ flex: 1, height: 20, background: '#f3f4f6', borderRadius: 3, overflow: 'hidden' }}>
              <div style={{ width: `${w}%`, height: '100%', background: c + '22', borderLeft: `3px solid ${c}`, display: 'flex', alignItems: 'center', paddingLeft: 7 }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: c }}>
                  {v} <span style={{ opacity: 0.7, fontWeight: 400 }}>({pct(v, total)}%)</span>
                </span>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
