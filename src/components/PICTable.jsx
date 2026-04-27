import React from 'react'

const th = { fontSize: 10, fontWeight: 600, color: '#9ca3af', textAlign: 'left', padding: '4px 8px', borderBottom: '1px solid #f3f4f6', textTransform: 'uppercase' }
const td = { padding: '7px 8px', borderBottom: '1px solid #f9fafb', color: '#374151' }

export default function PICTable({ data }) {
  const ps = data.picStatus
  const maxLeads = Math.max(...Object.keys(ps).map(p => Object.values(ps[p]).reduce((a, b) => a + b, 0)))

  const sorted = Object.keys(ps).sort((a, b) => {
    const ta = Object.values(ps[a]).reduce((x, y) => x + y, 0)
    const tb = Object.values(ps[b]).reduce((x, y) => x + y, 0)
    return tb - ta
  })

  const pct = (a, b) => b === 0 ? 0 : Math.round(a / b * 100)

  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
      <thead>
        <tr>
          {['PIC','Total','Volume','Convert','Cancel','Grade'].map(h => (
            <th key={h} style={th}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sorted.map(pic => {
          const s      = ps[pic]
          const total  = Object.values(s).reduce((a, b) => a + b, 0)
          const approved = (s['APPROVE']||0)+(s['PPD']||0)+(s['PO']||0)+(s['SRE']||0)+(s['CA']||0)
          const cancel = s['CANCEL PROSES'] || 0
          const convPct = pct(approved, total)
          const canPct  = pct(cancel, total)
          const barW    = Math.round(total / maxLeads * 70)

          const grade = convPct >= 20 ? { label:'Top', bg:'#d1fae5', color:'#065f46' }
                      : convPct >= 10 ? { label:'Mid', bg:'#fef3c7', color:'#92400e' }
                      :                 { label:'Low', bg:'#fee2e2', color:'#991b1b' }

          const convColor = convPct >= 20 ? '#3B6D11' : convPct >= 10 ? '#854F0B' : '#A32D2D'

          return (
            <tr key={pic}>
              <td style={{ ...td, fontWeight: 600 }}>{pic}</td>
              <td style={td}>{total}</td>
              <td style={td}>
                <span style={{ height: 6, borderRadius: 3, background: '#378ADD', display: 'inline-block', width: barW, verticalAlign: 'middle' }} />
              </td>
              <td style={{ ...td, color: convColor, fontWeight: 600 }}>{convPct}%</td>
              <td style={{ ...td, color: '#9ca3af' }}>{canPct}%</td>
              <td style={td}>
                <span style={{ fontSize: 10, padding: '2px 9px', borderRadius: 20, fontWeight: 600, background: grade.bg, color: grade.color }}>
                  {grade.label}
                </span>
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
