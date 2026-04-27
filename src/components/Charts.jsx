import React from 'react'
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, ArcElement, Tooltip, Legend,
} from 'chart.js'
import { Bar, Line, Doughnut } from 'react-chartjs-2'
import { MONTHS, MONTH_LABELS, PIC_COLORS } from '../data'

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend)

const baseOpts = (extra = {}) => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  ...extra,
})

const axisOpts = (indexAxis = 'x') => ({
  ...baseOpts(),
  indexAxis,
  scales: {
    x: { grid: { color: indexAxis === 'y' ? 'rgba(0,0,0,0.04)' : 'rgba(0,0,0,0)' }, ticks: { color: '#9ca3af', font: { size: 10 } } },
    y: { grid: { color: indexAxis === 'x' ? 'rgba(0,0,0,0.05)' : 'rgba(0,0,0,0)' }, ticks: { color: '#9ca3af', font: { size: 10 } } },
  },
})

// ─── Monthly Bar ──────────────────────────────────────────────────────────────
export function MonthlyChart({ data }) {
  const vals = MONTHS.map(m => data.monthData[m] || 0)
  return (
    <div style={{ position: 'relative', height: 180 }}>
      <Bar
        data={{ labels: MONTH_LABELS, datasets: [{ label: 'Leads', data: vals, backgroundColor: 'rgba(55,138,221,0.2)', borderColor: '#378ADD', borderWidth: 2, borderRadius: 5 }] }}
        options={axisOpts()}
      />
    </div>
  )
}

// ─── Source Doughnut ─────────────────────────────────────────────────────────
const SRC_COLORS = ['#378ADD','#1D9E75','#BA7517','#534AB7']
export function SourceChart({ data }) {
  const keys = Object.keys(data.sourceTotal).sort((a, b) => data.sourceTotal[b] - data.sourceTotal[a])
  const vals = keys.map(k => data.sourceTotal[k])
  return (
    <>
      <div style={{ position: 'relative', height: 200 }}>
        <Doughnut
          data={{ labels: keys, datasets: [{ data: vals, backgroundColor: SRC_COLORS.map(c => c + 'CC'), borderColor: SRC_COLORS, borderWidth: 2, hoverOffset: 6 }] }}
          options={{ ...baseOpts(), cutout: '60%' }}
        />
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 10 }}>
        {keys.map((k, i) => (
          <span key={k} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#6b7280' }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: SRC_COLORS[i], flexShrink: 0 }} />
            {k} ({vals[i]})
          </span>
        ))}
      </div>
    </>
  )
}

// ─── Platform Bar (horizontal) ───────────────────────────────────────────────
export function PlatformChart({ data }) {
  const sorted = Object.entries(data.platData).sort((a, b) => b[1] - a[1]).slice(0, 7)
  const h = Math.max(200, sorted.length * 30 + 60)
  return (
    <div style={{ position: 'relative', height: h }}>
      <Bar
        data={{ labels: sorted.map(([k]) => k.length > 16 ? k.slice(0, 16) + '…' : k), datasets: [{ data: sorted.map(([, v]) => v), backgroundColor: 'rgba(29,158,117,0.2)', borderColor: '#1D9E75', borderWidth: 1.5, borderRadius: 3 }] }}
        options={axisOpts('y')}
      />
    </div>
  )
}

// ─── PIC Trend Line ──────────────────────────────────────────────────────────
export function PICTrendChart({ data }) {
  const datasets = Object.entries(data.picMonth).map(([pic, mv]) => ({
    label: pic,
    data: MONTHS.map(m => mv[m] || 0),
    borderColor: PIC_COLORS[pic],
    backgroundColor: PIC_COLORS[pic] + '22',
    borderWidth: 2, pointRadius: 3, tension: 0.3, fill: false,
  }))
  return (
    <>
      <div style={{ position: 'relative', height: 200 }}>
        <Line data={{ labels: MONTH_LABELS, datasets }} options={axisOpts()} />
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 10 }}>
        {Object.entries(PIC_COLORS).map(([p, c]) => (
          <span key={p} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#6b7280' }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: c }} />
            {p}
          </span>
        ))}
      </div>
    </>
  )
}

// ─── Porto Bar ────────────────────────────────────────────────────────────────
const PORTO_COLORS = ['#378ADD','#1D9E75','#BA7517','#D4537E','#888780']
export function PortoChart({ data }) {
  const entries = Object.entries(data.portoData).sort((a, b) => b[1] - a[1])
  return (
    <div style={{ position: 'relative', height: 130 }}>
      <Bar
        data={{ labels: entries.map(([k]) => k), datasets: [{ data: entries.map(([, v]) => v), backgroundColor: PORTO_COLORS.map(c => c + '33'), borderColor: PORTO_COLORS, borderWidth: 1.5, borderRadius: 4 }] }}
        options={axisOpts()}
      />
    </div>
  )
}

// ─── Area Bar (horizontal) ───────────────────────────────────────────────────
export function AreaChart({ data }) {
  const entries = Object.entries(data.areaData).sort((a, b) => b[1] - a[1]).slice(0, 9)
  const h = Math.max(220, entries.length * 26 + 60)
  return (
    <div style={{ position: 'relative', height: h }}>
      <Bar
        data={{ labels: entries.map(([k]) => k), datasets: [{ data: entries.map(([, v]) => v), backgroundColor: 'rgba(83,74,183,0.2)', borderColor: '#534AB7', borderWidth: 1.5, borderRadius: 3 }] }}
        options={axisOpts('y')}
      />
    </div>
  )
}

// ─── Source Quality Grouped Bar ───────────────────────────────────────────────
export function SrcQualChart({ data }) {
  const srcs = ['ADIRAKU','ADIRACOID','MOMOBIL','KPM PRIMA']
  const pct  = (a, b) => b === 0 ? 0 : Math.round(a / b * 100)
  const mkS  = (key, color, label) => ({
    label, borderRadius: 3, borderWidth: 1.5,
    backgroundColor: color + '44', borderColor: color,
    data: srcs.map(s => {
      const total = Object.values(data.srcStatus[s] || {}).reduce((a, b) => a + b, 0)
      const v = key === 'APPROVE'
        ? (data.srcStatus[s]?.['APPROVE']||0)+(data.srcStatus[s]?.['PPD']||0)+(data.srcStatus[s]?.['PO']||0)
        : data.srcStatus[s]?.[key] || 0
      return pct(v, total)
    }),
  })
  return (
    <>
      <div style={{ position: 'relative', height: 200 }}>
        <Bar
          data={{ labels: srcs, datasets: [mkS('APPROVE','#639922','Converted%'), mkS('CANCEL PROSES','#E24B4A','Cancel%'), mkS('REJECT','#888780','Reject%')] }}
          options={{ ...axisOpts(), scales: { x: { grid: { display: false }, ticks: { color: '#9ca3af', font: { size: 11 } } }, y: { grid: { color: 'rgba(0,0,0,0.04)' }, ticks: { color: '#9ca3af', font: { size: 10 }, callback: v => v + '%' } } } }}
        />
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 10 }}>
        {[['#639922','Converted%'],['#E24B4A','Cancel%'],['#888780','Reject%']].map(([c, l]) => (
          <span key={l} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#6b7280' }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: c }} />
            {l}
          </span>
        ))}
      </div>
    </>
  )
}
