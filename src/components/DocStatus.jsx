import React from 'react'

function DocBar({ label, pct, color, detail }) {
  return (
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 11, color: '#9ca3af', marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 700, color, marginBottom: 4 }}>{pct}%</div>
      <div style={{ height: 7, background: '#f3f4f6', borderRadius: 10, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 10 }} />
      </div>
      <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 4 }}>{detail}</div>
    </div>
  )
}

export default function DocStatus({ data }) {
  const fmt  = n => n.toLocaleString('id-ID')
  const p    = (a, b) => Math.round(a / (a + b) * 100)
  const { soData, ktpData } = data

  return (
    <div style={{ display: 'flex', gap: 18, marginTop: 14 }}>
      <DocBar
        label="SO Cabang received"
        pct={p(soData.sudah, soData.belum)}
        color="#1D9E75"
        detail={`${fmt(soData.sudah)} dari ${fmt(soData.sudah + soData.belum)}`}
      />
      <DocBar
        label="KTP received"
        pct={p(ktpData.sudah, ktpData.belum)}
        color="#378ADD"
        detail={`${fmt(ktpData.sudah)} dari ${fmt(ktpData.sudah + ktpData.belum)}`}
      />
    </div>
  )
}
